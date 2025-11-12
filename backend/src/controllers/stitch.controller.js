const stitchService = require('../services/stitch.service');
const { getStreamsArray } = require('./stream.controller');
const logger = require('../utils/logger');

// Stitch state
let stitchState = {
  isRunning: false,
  config: {
    layout: process.env.DEFAULT_LAYOUT || '4x4',
    resolution: process.env.DEFAULT_RESOLUTION || '1920x1080',
    framerate: parseInt(process.env.DEFAULT_FRAMERATE) || 30,
    bitrate: process.env.DEFAULT_BITRATE || '4000k',
    selectedAudioSource: 0, // Index of stream to use for audio
  },
  startedAt: null,
  process: null,
};

/**
 * Start stream stitching
 */
exports.startStitching = async (req, res, next) => {
  try {
    if (stitchState.isRunning) {
      return res.status(400).json({
        success: false,
        error: 'Stitching is already running',
      });
    }

    const config = {
      layout: req.body.layout || stitchState.config.layout,
      resolution: req.body.resolution || stitchState.config.resolution,
      framerate: req.body.framerate || stitchState.config.framerate,
      bitrate: req.body.bitrate || stitchState.config.bitrate,
    };

    // Get enabled streams
    const streams = getStreamsArray().filter(s => s.enabled);

    if (streams.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No enabled streams available',
      });
    }

    logger.info('Starting stream stitching with config:', config);

    // Start stitching process
    const ffmpegProcess = await stitchService.startStitching(streams, config);

    stitchState = {
      isRunning: true,
      config,
      startedAt: new Date().toISOString(),
      process: ffmpegProcess,
      streamCount: streams.length,
    };

    // Emit event via Socket.IO
    const io = req.app.get('io');
    io.to('stitch').emit('stitch:started', {
      config,
      streamCount: streams.length,
      timestamp: stitchState.startedAt,
    });

    res.json({
      success: true,
      message: 'Stitching started successfully',
      data: {
        config,
        streamCount: streams.length,
        startedAt: stitchState.startedAt,
        outputUrl: `http://${req.hostname}:${process.env.PORT || 3000}/output/playlist.m3u8`,
      },
    });
  } catch (error) {
    logger.error('Error starting stitching:', error);
    next(error);
  }
};

/**
 * Stop stream stitching
 */
exports.stopStitching = async (req, res, next) => {
  try {
    if (!stitchState.isRunning) {
      return res.status(400).json({
        success: false,
        error: 'Stitching is not running',
      });
    }

    logger.info('Stopping stream stitching');

    // Stop the FFmpeg process
    if (stitchState.process) {
      stitchService.stopStitching(stitchState.process);
    }

    const duration = stitchState.startedAt 
      ? Math.floor((new Date() - new Date(stitchState.startedAt)) / 1000)
      : 0;

    stitchState = {
      isRunning: false,
      config: stitchState.config,
      startedAt: null,
      process: null,
    };

    // Emit event via Socket.IO
    const io = req.app.get('io');
    io.to('stitch').emit('stitch:stopped', {
      duration,
      timestamp: new Date().toISOString(),
    });

    res.json({
      success: true,
      message: 'Stitching stopped successfully',
      data: {
        duration: `${duration} seconds`,
      },
    });
  } catch (error) {
    logger.error('Error stopping stitching:', error);
    next(error);
  }
};

/**
 * Get stitching status
 */
exports.getStitchStatus = async (req, res, next) => {
  try {
    const status = {
      isRunning: stitchState.isRunning,
      config: stitchState.config,
      startedAt: stitchState.startedAt,
      streamCount: stitchState.streamCount || 0,
      uptime: stitchState.startedAt 
        ? Math.floor((new Date() - new Date(stitchState.startedAt)) / 1000)
        : 0,
      outputUrl: stitchState.isRunning 
        ? `http://${req.hostname}:${process.env.PORT || 3000}/output/playlist.m3u8`
        : null,
    };

    res.json({
      success: true,
      data: status,
    });
  } catch (error) {
    logger.error('Error fetching stitch status:', error);
    next(error);
  }
};

/**
 * Update stitching configuration
 */
exports.updateStitchConfig = async (req, res, next) => {
  try {
    const { layout, resolution, framerate, bitrate } = req.body;

    // If stitching is running, we need to restart with new config
    if (stitchState.isRunning) {
      return res.status(400).json({
        success: false,
        error: 'Cannot update config while stitching is running. Please stop first.',
      });
    }

    stitchState.config = {
      ...(layout && { layout }),
      ...(resolution && { resolution }),
      ...(framerate && { framerate }),
      ...(bitrate && { bitrate }),
    };

    logger.info('Stitch configuration updated:', stitchState.config);

    res.json({
      success: true,
      message: 'Configuration updated successfully',
      data: stitchState.config,
    });
  } catch (error) {
    logger.error('Error updating stitch config:', error);
    next(error);
  }
};

/**
 * Get available layouts
 */
exports.getAvailableLayouts = async (req, res, next) => {
  try {
    const layouts = [
      {
        id: '1x1',
        name: 'Single View',
        rows: 1,
        columns: 1,
        maxStreams: 1,
        description: 'Single stream display',
      },
      {
        id: '2x2',
        name: '2x2 Grid',
        rows: 2,
        columns: 2,
        maxStreams: 4,
        description: '4 streams in a 2x2 grid',
      },
      {
        id: '3x3',
        name: '3x3 Grid',
        rows: 3,
        columns: 3,
        maxStreams: 9,
        description: '9 streams in a 3x3 grid',
      },
      {
        id: '4x4',
        name: '4x4 Grid',
        rows: 4,
        columns: 4,
        maxStreams: 16,
        description: '16 streams in a 4x4 grid',
      },
    ];

    res.json({
      success: true,
      data: layouts,
    });
  } catch (error) {
    logger.error('Error fetching layouts:', error);
    next(error);
  }
};

/**
 * Take snapshot of current stitched output
 */
exports.takeSnapshot = async (req, res, next) => {
  try {
    if (!stitchState.isRunning) {
      return res.status(400).json({
        success: false,
        error: 'Stitching is not running',
      });
    }

    logger.info('Taking snapshot of stitched output');

    const snapshotPath = await stitchService.takeSnapshot();

    res.json({
      success: true,
      message: 'Snapshot captured successfully',
      data: {
        path: snapshotPath,
        url: `/output/${snapshotPath.split('/').pop()}`,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    logger.error('Error taking snapshot:', error);
    next(error);
  }
};
