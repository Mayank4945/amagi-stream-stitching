/**
 * Select audio source from grid position
 */
exports.selectAudioSource = async (req, res, next) => {
  try {
    const { position } = req.body;

    if (position === undefined || position < 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid position',
      });
    }

    stitchState.config.selectedAudioSource = position;

    logger.info(`Audio source selected: position ${position}`);

    // If stitching is running, we need to restart with new audio source
    if (stitchState.isRunning) {
      const streams = getStreamsArray().filter(s => s.enabled);
      
      // Stop current process
      if (stitchState.process) {
        stitchService.stopStitching(stitchState.process);
      }

      // Restart with new audio source
      const ffmpegProcess = await stitchService.startStitching(streams, stitchState.config);
      stitchState.process = ffmpegProcess;

      // Emit event via Socket.IO
      const io = req.app.get('io');
      io.to('stitch').emit('audio:changed', {
        position,
        timestamp: new Date().toISOString(),
      });
    }

    res.json({
      success: true,
      message: `Audio source changed to position ${position}`,
      data: {
        selectedAudioSource: position,
      },
    });
  } catch (error) {
    logger.error('Error selecting audio source:', error);
    next(error);
  }
};
