const express = require('express');
const router = express.Router();
const stitchController = require('../controllers/stitch.controller');
const { selectAudioSource } = require('../controllers/audioSource');
const { validateStitchConfig } = require('../middleware/validation');

/**
 * @route   POST /api/stitch/start
 * @desc    Start stream stitching
 * @access  Public
 */
router.post('/start', validateStitchConfig, stitchController.startStitching);

/**
 * @route   POST /api/stitch/stop
 * @desc    Stop stream stitching
 * @access  Public
 */
router.post('/stop', stitchController.stopStitching);

/**
 * @route   GET /api/stitch/status
 * @desc    Get stitching status
 * @access  Public
 */
router.get('/status', stitchController.getStitchStatus);

/**
 * @route   PUT /api/stitch/config
 * @desc    Update stitching configuration
 * @access  Public
 */
router.put('/config', validateStitchConfig, stitchController.updateStitchConfig);

/**
 * @route   GET /api/stitch/layouts
 * @desc    Get available layouts
 * @access  Public
 */
router.get('/layouts', stitchController.getAvailableLayouts);

/**
 * @route   POST /api/stitch/snapshot
 * @desc    Take a snapshot of current stitched output
 * @access  Public
 */
router.post('/snapshot', stitchController.takeSnapshot);

/**
 * @route   POST /api/stitch/audio-source
 * @desc    Select audio source from grid position
 * @access  Public
 */
router.post('/audio-source', selectAudioSource);

module.exports = router;
