const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');
const NodeMediaServer = require('node-media-server');

// Load environment variables
dotenv.config();

// Import routes
const streamRoutes = require('./routes/stream.routes');
const stitchRoutes = require('./routes/stitch.routes');
const healthRoutes = require('./routes/health.routes');
const authRoutes = require('./routes/auth.routes');

// Import services
const logger = require('./utils/logger');
const { errorHandler } = require('./middleware/errorHandler');
const { requestLogger } = require('./middleware/requestLogger');

// Initialize Express app
const app = express();
const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});

// Make io accessible to routes
app.set('io', io);

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// Serve static files (HLS output)
app.use('/output', express.static('storage/output'));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/streams', streamRoutes);
app.use('/api/stitch', stitchRoutes);
app.use('/api/health', healthRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    name: 'Amagi Multi-View Stream Stitching API',
    version: '1.0.0',
    status: 'operational',
    endpoints: {
      auth: '/api/auth',
      streams: '/api/streams',
      stitch: '/api/stitch',
      health: '/api/health',
      output: '/output',
    },
  });
});

// Error handling
app.use(errorHandler);

// Socket.IO connection handling
io.on('connection', (socket) => {
  logger.info(`Client connected: ${socket.id}`);

  socket.on('disconnect', () => {
    logger.info(`Client disconnected: ${socket.id}`);
  });

  socket.on('subscribe:streams', () => {
    socket.join('streams');
    logger.info(`Client ${socket.id} subscribed to streams`);
  });

  socket.on('subscribe:stitch', () => {
    socket.join('stitch');
    logger.info(`Client ${socket.id} subscribed to stitch updates`);
  });
});

// RTMP Server Configuration
const rtmpConfig = {
  rtmp: {
    port: parseInt(process.env.RTMP_PORT) || 1935,
    chunk_size: 60000,
    gop_cache: true,
    ping: 30,
    ping_timeout: 60,
  },
  http: {
    port: 8000,
    allow_origin: '*',
    mediaroot: './storage/media',
  },
  trans: {
    ffmpeg: process.env.FFMPEG_PATH || 'ffmpeg',
    tasks: [
      {
        app: 'live',
        hls: true,
        hlsFlags: '[hls_time=4:hls_list_size=5:hls_flags=delete_segments]',
        hlsKeep: false,
        dash: false,
      },
    ],
  },
};

// Initialize RTMP Server
const nms = new NodeMediaServer(rtmpConfig);

// RTMP Server Events
nms.on('preConnect', (id, args) => {
  logger.info(`[RTMP] PreConnect ID: ${id}, Args: ${JSON.stringify(args)}`);
});

nms.on('postConnect', (id, args) => {
  logger.info(`[RTMP] PostConnect ID: ${id}`);
});

nms.on('doneConnect', (id, args) => {
  logger.info(`[RTMP] DoneConnect ID: ${id}`);
});

nms.on('prePublish', (id, StreamPath, args) => {
  logger.info(`[RTMP] PrePublish ID: ${id}, StreamPath: ${StreamPath}`);
  
  // Emit event to connected clients
  io.to('streams').emit('stream:started', {
    id,
    path: StreamPath,
    timestamp: new Date().toISOString(),
  });
});

nms.on('postPublish', (id, StreamPath, args) => {
  logger.info(`[RTMP] PostPublish ID: ${id}, StreamPath: ${StreamPath}`);
});

nms.on('donePublish', (id, StreamPath, args) => {
  logger.info(`[RTMP] DonePublish ID: ${id}, StreamPath: ${StreamPath}`);
  
  // Emit event to connected clients
  io.to('streams').emit('stream:stopped', {
    id,
    path: StreamPath,
    timestamp: new Date().toISOString(),
  });
});

// Start servers
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  logger.info(`🚀 Backend API Server running on port ${PORT}`);
  logger.info(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  logger.info(`🌐 CORS enabled for: ${process.env.CORS_ORIGIN || 'http://localhost:5173'}`);
});

nms.run();
logger.info(`📡 RTMP Server running on port ${rtmpConfig.rtmp.port}`);
logger.info(`🎥 HTTP Media Server running on port ${rtmpConfig.http.port}`);

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
    nms.stop();
    logger.info('RTMP server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
    nms.stop();
    logger.info('RTMP server closed');
    process.exit(0);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection:', { reason: reason?.message || reason, stack: reason?.stack });
  // Don't exit in development for better debugging
  if (process.env.NODE_ENV === 'production') {
    process.exit(1);
  }
});

module.exports = { app, server, io };
