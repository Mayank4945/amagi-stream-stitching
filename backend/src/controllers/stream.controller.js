const { v4: uuidv4 } = require('uuid');
const streamService = require('../services/stream.service');
const logger = require('../utils/logger');

// In-memory storage (replace with database in production)
let streams = [];

/**
 * Get all streams
 */
exports.getAllStreams = async (req, res, next) => {
  try {
    logger.info('Fetching all streams');
    
    res.json({
      success: true,
      count: streams.length,
      data: streams,
    });
  } catch (error) {
    logger.error('Error fetching streams:', error);
    next(error);
  }
};

/**
 * Get stream by ID
 */
exports.getStreamById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const stream = streams.find(s => s.id === id);

    if (!stream) {
      return res.status(404).json({
        success: false,
        error: 'Stream not found',
      });
    }

    res.json({
      success: true,
      data: stream,
    });
  } catch (error) {
    logger.error('Error fetching stream:', error);
    next(error);
  }
};

/**
 * Add new stream
 */
exports.addStream = async (req, res, next) => {
  try {
    const { name, url, position, enabled = true } = req.body;

    // Check if we've reached max streams
    if (streams.length >= parseInt(process.env.MAX_STREAMS || 16)) {
      return res.status(400).json({
        success: false,
        error: `Maximum ${process.env.MAX_STREAMS || 16} streams allowed`,
      });
    }

    // Check if position is already taken
    if (streams.some(s => s.position === position)) {
      return res.status(400).json({
        success: false,
        error: `Position ${position} is already occupied`,
      });
    }

    const stream = {
      id: uuidv4(),
      name,
      url,
      position,
      enabled,
      status: 'idle',
      health: 'unknown',
      stats: {
        bitrate: 0,
        fps: 0,
        resolution: null,
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    streams.push(stream);

    logger.info(`Stream added: ${stream.id} - ${name}`);

    // Emit event via Socket.IO
    const io = req.app.get('io');
    io.to('streams').emit('stream:added', stream);

    res.status(201).json({
      success: true,
      data: stream,
    });
  } catch (error) {
    logger.error('Error adding stream:', error);
    next(error);
  }
};

/**
 * Update stream
 */
exports.updateStream = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, url, position, enabled } = req.body;

    const streamIndex = streams.findIndex(s => s.id === id);

    if (streamIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Stream not found',
      });
    }

    // Check if new position is already taken by another stream
    if (position !== undefined && 
        streams.some(s => s.position === position && s.id !== id)) {
      return res.status(400).json({
        success: false,
        error: `Position ${position} is already occupied`,
      });
    }

    // Update stream
    streams[streamIndex] = {
      ...streams[streamIndex],
      ...(name && { name }),
      ...(url && { url }),
      ...(position !== undefined && { position }),
      ...(enabled !== undefined && { enabled }),
      updatedAt: new Date().toISOString(),
    };

    logger.info(`Stream updated: ${id}`);

    // Emit event via Socket.IO
    const io = req.app.get('io');
    io.to('streams').emit('stream:updated', streams[streamIndex]);

    res.json({
      success: true,
      data: streams[streamIndex],
    });
  } catch (error) {
    logger.error('Error updating stream:', error);
    next(error);
  }
};

/**
 * Delete stream
 */
exports.deleteStream = async (req, res, next) => {
  try {
    const { id } = req.params;

    const streamIndex = streams.findIndex(s => s.id === id);

    if (streamIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Stream not found',
      });
    }

    const deletedStream = streams.splice(streamIndex, 1)[0];

    logger.info(`Stream deleted: ${id}`);

    // Emit event via Socket.IO
    const io = req.app.get('io');
    io.to('streams').emit('stream:deleted', { id });

    res.json({
      success: true,
      message: 'Stream deleted successfully',
      data: deletedStream,
    });
  } catch (error) {
    logger.error('Error deleting stream:', error);
    next(error);
  }
};

/**
 * Test stream connectivity
 */
exports.testStream = async (req, res, next) => {
  try {
    const { id } = req.params;
    const stream = streams.find(s => s.id === id);

    if (!stream) {
      return res.status(404).json({
        success: false,
        error: 'Stream not found',
      });
    }

    logger.info(`Testing stream: ${id}`);

    // Test stream using FFprobe
    const testResult = await streamService.testStreamConnection(stream.url);

    // Update stream status
    const streamIndex = streams.findIndex(s => s.id === id);
    streams[streamIndex].health = testResult.success ? 'healthy' : 'unhealthy';
    streams[streamIndex].stats = testResult.stats || streams[streamIndex].stats;

    res.json({
      success: true,
      data: testResult,
    });
  } catch (error) {
    logger.error('Error testing stream:', error);
    next(error);
  }
};

/**
 * Get stream statistics
 */
exports.getStreamStats = async (req, res, next) => {
  try {
    const { id } = req.params;
    const stream = streams.find(s => s.id === id);

    if (!stream) {
      return res.status(404).json({
        success: false,
        error: 'Stream not found',
      });
    }

    const stats = await streamService.getStreamStats(stream.url);

    res.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    logger.error('Error fetching stream stats:', error);
    next(error);
  }
};

// Export streams array for use by other controllers
exports.getStreamsArray = () => streams;
