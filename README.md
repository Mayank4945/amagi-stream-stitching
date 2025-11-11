# Amagi Multi-View Stream Stitching Platform

## 🎥 Project Overview

Enterprise-grade multi-view stream stitching application that combines up to 16 live video streams into a single unified output with real-time monitoring capabilities.

**Key Features:**
- ✅ Support for up to 16 concurrent video streams
- ✅ Real-time stream stitching and compositing
- ✅ Multi-view monitoring dashboard
- ✅ Support for RTMP, RTSP, HLS, and HTTP streams
- ✅ Customizable grid layouts (1x1, 2x2, 3x3, 4x4)
- ✅ Hardware acceleration support (when available)
- ✅ Cloud processing offloading for resource-limited systems
- ✅ RESTful API for programmatic control
- ✅ WebSocket for real-time updates
- ✅ Health monitoring and auto-recovery

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Client Browser (React)                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │  Dashboard   │  │ Stream Grid  │  │   Controls   │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
                            ↕ HTTP/WebSocket
┌─────────────────────────────────────────────────────────────┐
│              Backend API Server (Node.js/Express)            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │  REST API    │  │   WebSocket  │  │   Auth       │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
                            ↕
┌─────────────────────────────────────────────────────────────┐
│           Stream Processing Engine (FFmpeg/Node)             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │ Ingestion    │  │  Stitcher    │  │   Output     │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
                            ↕
┌─────────────────────────────────────────────────────────────┐
│                    Input Streams (RTMP/RTSP/HLS)             │
│         Camera 1 ... Camera 16 / Cloud Stream Sources        │
└─────────────────────────────────────────────────────────────┘
```

---

## 💻 System Requirements

### Minimum (Local Development)
- **CPU:** Intel i5 or equivalent (Your i5-6200U ✅)
- **RAM:** 8GB (Your system ✅)
- **OS:** Windows 10/11, Linux, macOS
- **Node.js:** v18+ (You have v20.11.1 ✅)
- **FFmpeg:** Latest version (You have v8.0 ✅)
- **Docker:** Latest (You have v27.4.0 ✅)

### Recommended (Production)
- **CPU:** 8+ cores
- **RAM:** 32GB+
- **GPU:** NVIDIA with CUDA support
- **Network:** Gigabit Ethernet

### ☁️ FREE Cloud Solutions for Limited Hardware

Since you have an i5-6200U with 8GB RAM, we'll use these **FREE** cloud services:

1. **Oracle Cloud Free Tier** (BEST for video processing)
   - 2 AMD-based Compute VMs (1/8 OCPU, 1GB RAM each)
   - 4 Arm-based Ampere A1 cores (24GB RAM) - **FREE FOREVER**
   - 200GB Block Volume
   - Perfect for offloading heavy stream processing

2. **AWS Free Tier** (12 months free)
   - EC2 t2.micro instance
   - 30GB EBS storage
   - Lambda for serverless processing

3. **Google Cloud Platform Free Tier**
   - e2-micro instance (2 vCPU, 1GB RAM)
   - 30GB storage

4. **Cloudflare Stream** (Free tier: 1000 minutes/month)
   - Free CDN and stream delivery
   - No encoding fees on free tier

5. **Netlify/Vercel** (FREE)
   - Frontend hosting
   - Serverless functions

---

## 📦 Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Amagi
```

### 2. Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

### 3. Environment Configuration

Copy `.env.example` to `.env` and configure:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Stream Configuration
MAX_STREAMS=16
DEFAULT_RESOLUTION=1920x1080
DEFAULT_FRAMERATE=30
DEFAULT_BITRATE=4000k

# Output Configuration
OUTPUT_FORMAT=hls
HLS_SEGMENT_DURATION=4

# Cloud Processing (Optional)
ENABLE_CLOUD_PROCESSING=false
ORACLE_CLOUD_INSTANCE_URL=
AWS_LAMBDA_ENDPOINT=

# Storage
VIDEO_STORAGE_PATH=./storage/videos
LOGS_PATH=./storage/logs
```

### 4. Run with Docker (Recommended)

```bash
docker-compose up -d
```

### 5. Run Locally (Development)

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

---

## 🚀 Quick Start

1. **Access the Web Dashboard:**
   - Open browser: `http://localhost:3000`

2. **Add Stream Sources:**
   ```bash
   curl -X POST http://localhost:3000/api/streams \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Camera 1",
       "url": "rtmp://example.com/live/stream1",
       "position": 0
     }'
   ```

3. **Start Stitching:**
   ```bash
   curl -X POST http://localhost:3000/api/stitch/start
   ```

4. **View Output:**
   - HLS Playlist: `http://localhost:3000/output/playlist.m3u8`

---

## 📚 API Documentation

### Stream Management

#### Add Stream
```http
POST /api/streams
Content-Type: application/json

{
  "name": "Camera 1",
  "url": "rtmp://source.com/stream",
  "position": 0,
  "enabled": true
}
```

#### List Streams
```http
GET /api/streams
```

#### Update Stream
```http
PUT /api/streams/:id
```

#### Delete Stream
```http
DELETE /api/streams/:id
```

### Stitching Control

#### Start Stitching
```http
POST /api/stitch/start
{
  "layout": "4x4",
  "resolution": "1920x1080",
  "framerate": 30
}
```

#### Stop Stitching
```http
POST /api/stitch/stop
```

#### Get Status
```http
GET /api/stitch/status
```

---

## 🎨 Supported Layouts

- **1x1** - Single stream
- **2x2** - 4 streams in 2x2 grid
- **3x3** - 9 streams in 3x3 grid
- **4x4** - 16 streams in 4x4 grid
- **Custom** - Define your own layout

---

## 🔧 Configuration

### Stream Input Formats
- RTMP (rtmp://)
- RTSP (rtsp://)
- HLS (http://.../playlist.m3u8)
- HTTP (http://.../stream)
- Local file (file://path/to/video.mp4)

### Output Formats
- HLS (HTTP Live Streaming) - Default
- RTMP (for re-streaming)
- MP4 (for recording)

---

## 🐳 Docker Deployment

```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

---

## ☁️ Cloud Deployment Guide

### Oracle Cloud Free Tier Setup (Recommended)

1. **Create Account:** https://oracle.com/cloud/free
2. **Launch ARM Instance:**
   - Shape: VM.Standard.A1.Flex (4 OCPU, 24GB RAM)
   - Image: Ubuntu 22.04
   - FREE FOREVER!

3. **Deploy:**
   ```bash
   ssh ubuntu@<instance-ip>
   git clone <repo>
   cd Amagi
   docker-compose up -d
   ```

4. **Configure Firewall:**
   - Allow ports: 80, 443, 3000, 1935 (RTMP)

---

## 📊 Performance Optimization

### For Limited Hardware (like yours):

1. **Reduce Stream Resolution:**
   ```env
   DEFAULT_RESOLUTION=1280x720
   DEFAULT_BITRATE=2000k
   ```

2. **Enable Cloud Offloading:**
   ```env
   ENABLE_CLOUD_PROCESSING=true
   ```

3. **Limit Concurrent Streams:**
   ```env
   MAX_STREAMS=4
   ```

4. **Use Hardware Acceleration:**
   ```env
   ENABLE_HARDWARE_ACCEL=true
   HW_ACCEL_DEVICE=auto
   ```

---

## 🧪 Testing

### Test with Sample Streams

```bash
# Use OBS Studio or ffmpeg to create test streams
ffmpeg -re -i sample.mp4 -c copy -f flv rtmp://localhost:1935/live/test1
ffmpeg -re -i sample.mp4 -c copy -f flv rtmp://localhost:1935/live/test2
```

### Run Tests
```bash
npm test
```

---

## 📝 Project Structure

```
Amagi/
├── backend/                 # Node.js API Server
│   ├── src/
│   │   ├── controllers/    # Route handlers
│   │   ├── services/       # Business logic
│   │   ├── models/         # Data models
│   │   ├── middleware/     # Express middleware
│   │   ├── utils/          # Utility functions
│   │   └── config/         # Configuration
│   ├── tests/              # Unit & integration tests
│   └── package.json
├── frontend/               # React Web Dashboard
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API clients
│   │   ├── hooks/         # Custom hooks
│   │   └── utils/         # Utilities
│   └── package.json
├── docker/                 # Docker configurations
│   ├── backend/
│   ├── frontend/
│   └── nginx/
├── docs/                   # Documentation
├── scripts/                # Utility scripts
├── docker-compose.yml
└── README.md
```

---

## 🤝 Contributing

This is a proprietary project for Amagi Company.

---

## 📄 License

Proprietary - Amagi Company © 2025

---

## 🆘 Support & Troubleshooting

### Common Issues

**Issue: High CPU usage**
- Solution: Reduce resolution, enable cloud processing, or limit streams

**Issue: Streams not syncing**
- Solution: Check network latency, adjust buffer sizes

**Issue: FFmpeg errors**
- Solution: Verify FFmpeg installation and stream URLs

### Contact
- **Email:** support@amagi.com
- **Documentation:** See `/docs` folder

---

## 🔮 Future Enhancements

- [ ] AI-based auto layout optimization
- [ ] Stream analytics and insights
- [ ] Multi-language audio support
- [ ] Advanced graphics overlays
- [ ] Mobile app (iOS/Android)
- [ ] Kubernetes orchestration
- [ ] Machine learning-based quality enhancement

---

**Built with ❤️ for Amagi Company**
