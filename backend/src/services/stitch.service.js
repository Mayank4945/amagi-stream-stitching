const ffmpeg = require('fluent-ffmpeg');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

// Set FFmpeg path if specified
if (process.env.FFMPEG_PATH) {
  ffmpeg.setFfmpegPath(process.env.FFMPEG_PATH);
}

/**
 * Calculate layout dimensions based on grid type
 */
const getLayoutDimensions = (layout, resolution) => {
  const [resWidth, resHeight] = resolution.split('x').map(Number);
  
  const layouts = {
    '1x1': { rows: 1, cols: 1 },
    '2x2': { rows: 2, cols: 2 },
    '3x3': { rows: 3, cols: 3 },
    '4x4': { rows: 4, cols: 4 },
  };

  const { rows, cols } = layouts[layout] || layouts['4x4'];
  
  const cellWidth = Math.floor(resWidth / cols);
  const cellHeight = Math.floor(resHeight / rows);

  return { rows, cols, cellWidth, cellHeight, resWidth, resHeight };
};

/**
 * Generate FFmpeg filter complex for grid layout
 */
const generateFilterComplex = (streams, config) => {
  const { layout, resolution } = config;
  const { rows, cols, cellWidth, cellHeight, resWidth, resHeight } = 
    getLayoutDimensions(layout, resolution);

  const streamCount = streams.length;
  const maxStreams = rows * cols;

  // Scale all inputs to cell size
  let filterComplex = [];
  for (let i = 0; i < streamCount && i < maxStreams; i++) {
    filterComplex.push(`[${i}:v]scale=${cellWidth}:${cellHeight}:force_original_aspect_ratio=decrease,pad=${cellWidth}:${cellHeight}:(ow-iw)/2:(oh-ih)/2,setsar=1[v${i}]`);
  }

  // Create grid layout using xstack
  let xstackInputs = [];
  let xstackLayout = [];
  
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const index = row * cols + col;
      if (index < streamCount) {
        xstackInputs.push(`[v${index}]`);
        xstackLayout.push(`${col * cellWidth}_${row * cellHeight}`);
      } else {
        // Fill empty cells with black
        filterComplex.push(`color=c=black:s=${cellWidth}x${cellHeight}:r=${config.framerate}[black${index}]`);
        xstackInputs.push(`[black${index}]`);
        xstackLayout.push(`${col * cellWidth}_${row * cellHeight}`);
      }
    }
  }

  // Combine all cells into grid
  const xstackFilter = `${xstackInputs.join('')}xstack=inputs=${rows * cols}:layout=${xstackLayout.join('|')}:fill=black[outv]`;
  filterComplex.push(xstackFilter);

  return filterComplex.join(';');
};

/**
 * Start stream stitching
 */
exports.startStitching = async (streams, config) => {
  try {
    logger.info(`Starting stitching with ${streams.length} streams`);

    // Ensure output directory exists
    const outputDir = path.join(__dirname, '../../storage/output');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputPath = path.join(outputDir, 'playlist.m3u8');

    // Create FFmpeg command
    const command = ffmpeg();

    // Add input streams
    streams.forEach(stream => {
      command.input(stream.url);
    });

    // Generate filter complex
    const filterComplex = generateFilterComplex(streams, config);
    command.complexFilter(filterComplex);

    // Select audio source (default to first stream if not specified)
    const audioSourceIndex = config.selectedAudioSource || 0;
    const audioMap = audioSourceIndex < streams.length ? `${audioSourceIndex}:a` : '0:a';

    // Output configuration
    command
      .outputOptions([
        '-map', '[outv]',
        '-map', audioMap, // Map audio from selected stream
        '-c:v', 'libx264',
        '-c:a', 'aac', // Audio codec
        '-b:a', process.env.DEFAULT_AUDIO_BITRATE || '128k', // Audio bitrate
        '-preset', 'veryfast',
        '-b:v', config.bitrate,
        '-maxrate', config.bitrate,
        '-bufsize', `${parseInt(config.bitrate) * 2}k`,
        '-r', config.framerate.toString(),
        '-g', (config.framerate * 2).toString(), // GOP size
        '-sc_threshold', '0',
        '-f', 'hls',
        '-hls_time', process.env.HLS_SEGMENT_DURATION || '4',
        '-hls_list_size', process.env.HLS_PLAYLIST_SIZE || '5',
        '-hls_flags', 'delete_segments',
        '-hls_segment_filename', path.join(outputDir, 'segment_%03d.ts'),
      ])
      .output(outputPath);

    // Enable hardware acceleration if configured
    if (process.env.ENABLE_HARDWARE_ACCEL === 'true') {
      const hwAccel = process.env.HW_ACCEL_DEVICE || 'auto';
      command.inputOptions(['-hwaccel', hwAccel]);
      logger.info(`Hardware acceleration enabled: ${hwAccel}`);
    }

    // Event handlers
    command
      .on('start', (commandLine) => {
        logger.info('FFmpeg process started');
        logger.debug('FFmpeg command:', commandLine);
      })
      .on('progress', (progress) => {
        if (progress.frames % 100 === 0) {
          logger.debug(`Processing: ${progress.frames} frames, ${progress.currentFps} fps, ${progress.currentKbps} kbps`);
        }
      })
      .on('error', (err, stdout, stderr) => {
        logger.error('FFmpeg error:', err.message);
        logger.error('FFmpeg stderr:', stderr);
      })
      .on('end', () => {
        logger.info('FFmpeg process ended');
      });

    // Run the command
    command.run();

    logger.info(`Stitching started. Output: ${outputPath}`);

    return command;
  } catch (error) {
    logger.error('Error starting stitching:', error);
    throw error;
  }
};

/**
 * Stop stream stitching
 */
exports.stopStitching = (ffmpegProcess) => {
  try {
    if (ffmpegProcess) {
      ffmpegProcess.kill('SIGTERM');
      logger.info('FFmpeg process terminated');
    }
  } catch (error) {
    logger.error('Error stopping stitching:', error);
    throw error;
  }
};

/**
 * Take snapshot of current output
 */
exports.takeSnapshot = async () => {
  try {
    const outputDir = path.join(__dirname, '../../storage/output');
    const timestamp = Date.now();
    const snapshotPath = path.join(outputDir, `snapshot_${timestamp}.jpg`);

    // Read the current HLS stream and capture a frame
    const playlistPath = path.join(outputDir, 'playlist.m3u8');

    return new Promise((resolve, reject) => {
      ffmpeg(playlistPath)
        .screenshots({
          timestamps: ['00:00:00'],
          filename: `snapshot_${timestamp}.jpg`,
          folder: outputDir,
          size: process.env.DEFAULT_RESOLUTION || '1920x1080',
        })
        .on('end', () => {
          logger.info(`Snapshot saved: ${snapshotPath}`);
          resolve(snapshotPath);
        })
        .on('error', (err) => {
          logger.error('Error taking snapshot:', err);
          reject(err);
        });
    });
  } catch (error) {
    logger.error('Error in takeSnapshot:', error);
    throw error;
  }
};

module.exports = exports;
