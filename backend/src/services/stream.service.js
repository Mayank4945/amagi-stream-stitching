const ffmpeg = require('fluent-ffmpeg');
const { exec } = require('child_process');
const { promisify } = require('util');
const logger = require('../utils/logger');

const execPromise = promisify(exec);

/**
 * Test stream connection using FFprobe
 */
exports.testStreamConnection = async (streamUrl) => {
  try {
    logger.info(`Testing stream connection: ${streamUrl}`);

    const command = `ffprobe -v error -show_entries format=duration,bit_rate,size -show_entries stream=codec_name,codec_type,width,height,r_frame_rate -of json "${streamUrl}"`;

    const { stdout, stderr } = await execPromise(command, {
      timeout: 15000, // 15 seconds timeout
    });

    if (stderr && !stdout) {
      throw new Error(stderr);
    }

    const probeData = JSON.parse(stdout);

    // Extract video stream info
    const videoStream = probeData.streams?.find(s => s.codec_type === 'video');
    
    const stats = {
      resolution: videoStream ? `${videoStream.width}x${videoStream.height}` : null,
      codec: videoStream?.codec_name || null,
      fps: videoStream ? eval(videoStream.r_frame_rate) : null,
      bitrate: probeData.format?.bit_rate || 0,
    };

    return {
      success: true,
      accessible: true,
      message: 'Stream is accessible',
      stats,
    };
  } catch (error) {
    logger.error(`Error testing stream ${streamUrl}:`, error.message);
    
    return {
      success: false,
      accessible: false,
      message: 'Stream is not accessible',
      error: error.message,
      stats: null,
    };
  }
};

/**
 * Get stream statistics
 */
exports.getStreamStats = async (streamUrl) => {
  try {
    const result = await this.testStreamConnection(streamUrl);
    
    if (!result.success) {
      throw new Error('Unable to fetch stream stats');
    }

    return {
      ...result.stats,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    logger.error('Error fetching stream stats:', error);
    throw error;
  }
};

/**
 * Probe stream details
 */
exports.probeStream = (streamUrl) => {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(streamUrl, (err, metadata) => {
      if (err) {
        reject(err);
      } else {
        resolve(metadata);
      }
    });
  });
};

module.exports = exports;
