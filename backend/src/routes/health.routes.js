const express = require('express');
const router = express.Router();
const os = require('os');
const { execSync } = require('child_process');

/**
 * @route   GET /api/health
 * @desc    Health check endpoint
 * @access  Public
 */
router.get('/', (req, res) => {
  const healthcheck = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    service: 'Amagi Stream Stitching API',
    version: '1.0.0',
  };

  res.json(healthcheck);
});

/**
 * @route   GET /api/health/system
 * @desc    System health information
 * @access  Public
 */
router.get('/system', (req, res) => {
  const totalMem = os.totalmem();
  const freeMem = os.freemem();
  const usedMem = totalMem - freeMem;

  const systemHealth = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    system: {
      platform: os.platform(),
      arch: os.arch(),
      hostname: os.hostname(),
      uptime: os.uptime(),
    },
    cpu: {
      model: os.cpus()[0].model,
      cores: os.cpus().length,
      loadAvg: os.loadavg(),
    },
    memory: {
      total: `${(totalMem / 1024 / 1024 / 1024).toFixed(2)} GB`,
      used: `${(usedMem / 1024 / 1024 / 1024).toFixed(2)} GB`,
      free: `${(freeMem / 1024 / 1024 / 1024).toFixed(2)} GB`,
      usagePercent: `${((usedMem / totalMem) * 100).toFixed(2)}%`,
    },
    process: {
      pid: process.pid,
      uptime: process.uptime(),
      memoryUsage: process.memoryUsage(),
      nodeVersion: process.version,
    },
  };

  res.json(systemHealth);
});

/**
 * @route   GET /api/health/ffmpeg
 * @desc    Check FFmpeg availability
 * @access  Public
 */
router.get('/ffmpeg', (req, res) => {
  try {
    const ffmpegVersion = execSync('ffmpeg -version').toString().split('\n')[0];
    
    res.json({
      status: 'available',
      version: ffmpegVersion,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      status: 'unavailable',
      error: error.message,
      timestamp: new Date().toISOString(),
    });
  }
});

module.exports = router;
