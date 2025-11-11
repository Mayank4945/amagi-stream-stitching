const express = require('express');
const router = express.Router();
const streamController = require('../controllers/stream.controller');
const { validateStream } = require('../middleware/validation');

/**
 * @route   GET /api/streams
 * @desc    Get all streams
 * @access  Public
 */
router.get('/', streamController.getAllStreams);

/**
 * @route   GET /api/streams/:id
 * @desc    Get stream by ID
 * @access  Public
 */
router.get('/:id', streamController.getStreamById);

/**
 * @route   POST /api/streams
 * @desc    Add new stream
 * @access  Public
 */
router.post('/', validateStream, streamController.addStream);

/**
 * @route   PUT /api/streams/:id
 * @desc    Update stream
 * @access  Public
 */
router.put('/:id', validateStream, streamController.updateStream);

/**
 * @route   DELETE /api/streams/:id
 * @desc    Delete stream
 * @access  Public
 */
router.delete('/:id', streamController.deleteStream);

/**
 * @route   POST /api/streams/:id/test
 * @desc    Test stream connectivity
 * @access  Public
 */
router.post('/:id/test', streamController.testStream);

/**
 * @route   GET /api/streams/:id/stats
 * @desc    Get stream statistics
 * @access  Public
 */
router.get('/:id/stats', streamController.getStreamStats);

module.exports = router;
