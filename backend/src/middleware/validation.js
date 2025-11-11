const Joi = require('joi');

/**
 * Validate stream input
 */
exports.validateStream = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().required().min(1).max(100),
    url: Joi.string().required().uri({
      scheme: ['rtmp', 'rtsp', 'http', 'https', 'file'],
    }),
    position: Joi.number().required().min(0).max(15),
    enabled: Joi.boolean().default(true),
  });

  const { error, value } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      details: error.details.map(d => ({
        field: d.path.join('.'),
        message: d.message,
      })),
    });
  }

  req.body = value;
  next();
};

/**
 * Validate stitch configuration
 */
exports.validateStitchConfig = (req, res, next) => {
  const schema = Joi.object({
    layout: Joi.string().valid('1x1', '2x2', '3x3', '4x4').default('4x4'),
    resolution: Joi.string().pattern(/^\d+x\d+$/).default('1920x1080'),
    framerate: Joi.number().min(15).max(60).default(30),
    bitrate: Joi.string().pattern(/^\d+k$/).default('4000k'),
  });

  const { error, value } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      details: error.details.map(d => ({
        field: d.path.join('.'),
        message: d.message,
      })),
    });
  }

  req.body = value;
  next();
};
