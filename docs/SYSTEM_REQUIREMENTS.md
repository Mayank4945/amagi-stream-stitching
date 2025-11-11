# 📋 Complete System Requirements for Amagi Stream Stitching Platform

## Overview
This document provides comprehensive information about all system requirements needed to develop, deploy, and operate the Amagi Multi-View Stream Stitching Platform.

---

## ✅ Already Installed on Your System

### 1. Node.js ✅
- **Your Version:** v20.11.1
- **Requirement:** v18.0.0 or higher
- **Status:** ✅ READY
- **Purpose:** Backend API server and frontend build tools

### 2. FFmpeg ✅
- **Your Version:** v8.0
- **Requirement:** v4.0 or higher
- **Status:** ✅ READY
- **Purpose:** Core video processing, stream stitching, transcoding

### 3. Git ✅
- **Your Version:** v2.44.0
- **Requirement:** v2.20 or higher
- **Status:** ✅ READY
- **Purpose:** Version control and deployment

### 4. Docker ✅
- **Your Version:** v27.4.0
- **Requirement:** v20.0 or higher
- **Status:** ✅ READY
- **Purpose:** Containerization and deployment

---

## ⚠️ Optional/Missing Components

### 5. Python (Optional)
- **Status:** ⚠️ Not found in PATH (but not critical)
- **Requirement:** v3.8 or higher (optional)
- **Purpose:** Additional video processing scripts (optional)
- **Action:** Can be skipped for basic functionality

**Install if needed:**
```powershell
# Download from https://www.python.org/downloads/
# During installation, check "Add Python to PATH"
```

---

## 🔧 Additional Software to Install

### 6. Redis (Optional - for Production)
- **Status:** 📦 Not installed
- **Purpose:** Caching, job queues, session storage
- **Required:** Optional (only for production/scaling)

**Windows Installation Options:**
```powershell
# Option A: Memurai (Redis for Windows)
# Download from: https://www.memurai.com/

# Option B: WSL2 + Redis
wsl --install
wsl
sudo apt update
sudo apt install redis-server
```

### 7. PostgreSQL or MongoDB (Optional - for Production)
- **Status:** 📦 Not installed
- **Purpose:** Persistent data storage
- **Required:** Optional (currently using in-memory storage)

**Install if needed:**
```powershell
# PostgreSQL
# Download from: https://www.postgresql.org/download/windows/

# MongoDB
# Download from: https://www.mongodb.com/try/download/community
```

---

## 💻 Hardware Requirements

### Your Current Hardware
```
CPU: Intel Core i5-6200U (2 cores, 4 threads, 2.3 GHz)
RAM: 8 GB
OS: Windows
```

### Capability Assessment

| Configuration | Your System | Recommended | Max Streams |
|--------------|-------------|-------------|-------------|
| **Local Dev** | ✅ Supported | i5, 8GB | 4 streams |
| **Local Production** | ⚠️ Limited | i7, 16GB | 4 streams |
| **Full Production** | ❌ Not Recommended | i9/Xeon, 32GB | 16 streams |

### Recommendations for Your System

**What You CAN Do:**
- ✅ Development and testing with 2-4 streams
- ✅ 2x2 grid layout
- ✅ 720p resolution at 25-30 FPS
- ✅ Perfect for learning and development

**What You SHOULD NOT Do:**
- ❌ 16 streams simultaneously (will crash/lag)
- ❌ 4x4 grid on local machine
- ❌ 1080p with multiple streams
- ❌ Production deployment locally

**Solution for 16 Streams:**
Use **Oracle Cloud Free Tier** (FREE FOREVER):
- 4 ARM CPU cores
- 24 GB RAM
- Handles 16+ streams easily
- See `docs/CLOUD_SOLUTIONS.md` for setup

---

## 🌐 Network Requirements

### Bandwidth Calculation

For streaming, calculate required bandwidth:

```
Single Stream Input: ~2-5 Mbps
Output Stream: ~2-8 Mbps (depending on bitrate)

Example for 4 streams:
- Input: 4 streams × 3 Mbps = 12 Mbps
- Output: 1 stream × 4 Mbps = 4 Mbps
- Total: ~16 Mbps required
```

### Your Network Should Have:
- **Download:** At least 50 Mbps (for input streams)
- **Upload:** At least 10 Mbps (for output stream)
- **Latency:** <50ms to stream sources
- **Stability:** Stable connection (no frequent drops)

---

## 🖥️ Operating System Compatibility

### Windows (Your System) ✅
- **Version:** Windows 10/11 (64-bit)
- **PowerShell:** v5.1 or higher
- **WSL2:** Optional but recommended for Linux tools

### Linux (Recommended for Production)
- Ubuntu 20.04/22.04 LTS
- Debian 11+
- CentOS 8+
- Better performance for FFmpeg

### macOS
- macOS 11 (Big Sur) or higher
- Homebrew for package management

---

## 📦 Node.js Package Dependencies

### Backend Dependencies (Auto-installed)
```json
{
  "express": "REST API framework",
  "socket.io": "Real-time WebSocket communication",
  "fluent-ffmpeg": "FFmpeg wrapper",
  "node-media-server": "RTMP server",
  "winston": "Logging",
  "joi": "Validation",
  "cors": "Cross-origin resource sharing",
  "helmet": "Security headers",
  "redis": "Optional caching",
  "bull": "Job queues"
}
```

### Frontend Dependencies (Auto-installed)
```json
{
  "react": "UI framework",
  "vite": "Build tool",
  "axios": "HTTP client",
  "socket.io-client": "WebSocket client",
  "hls.js": "HLS video player",
  "react-hot-toast": "Notifications"
}
```

---

## 🔐 Security Requirements

### Development
- No authentication required
- Local access only (localhost)
- Default ports are fine

### Production
- ✅ Change API_KEY in .env
- ✅ Change JWT_SECRET in .env
- ✅ Enable HTTPS (SSL/TLS)
- ✅ Configure firewall rules
- ✅ Add authentication middleware
- ✅ Use environment-specific secrets

---

## 🎯 Recommended Setup Path

### For Your i5-6200U System:

**Phase 1: Local Development (Now)**
```
✓ Install nothing additional
✓ Use existing: Node.js, FFmpeg, Git, Docker
✓ Run setup.ps1 script
✓ Start with 2-4 test streams
✓ Use 720p, 25 FPS, 2000k bitrate
```

**Phase 2: Scale Up (Later)**
```
✓ Setup Oracle Cloud Free Tier
✓ Deploy full application to cloud
✓ Handle all 16 streams
✓ Add Redis and PostgreSQL
✓ Enable production features
```

---

## 🚀 Quick Installation Summary

### What to Install NOW:
```
✅ Nothing! You have everything needed.
```

### What to Install LATER (Optional):
```
📦 Redis - For production scaling
📦 PostgreSQL/MongoDB - For persistent storage
📦 Python - For advanced video processing
```

### What to Setup in CLOUD:
```
☁️ Oracle Cloud Account (Free)
☁️ ARM Instance (4 cores, 24GB RAM)
☁️ Full production deployment
```

---

## 📊 Resource Usage Estimates

### Local Development (Your System)
```
CPU Usage: 40-60% with 4 streams
RAM Usage: 4-6 GB
Disk Usage: ~2 GB for application + storage
Network: ~16 Mbps total bandwidth
```

### Cloud Production (Oracle Free Tier)
```
CPU Usage: 20-40% with 16 streams
RAM Usage: 8-12 GB
Disk Usage: ~5 GB for application + storage
Network: ~50 Mbps total bandwidth
```

---

## ✅ Installation Verification

Run these commands to verify your setup:

```powershell
# Node.js
node --version
# Should show: v20.11.1 or higher

# npm
npm --version
# Should show: 9.0.0 or higher

# FFmpeg
ffmpeg -version
# Should show: version 4.0 or higher

# Git
git --version
# Should show: version 2.20 or higher

# Docker
docker --version
# Should show: version 20.0 or higher

# Docker Compose
docker-compose --version
# Should show: version 1.29 or higher
```

---

## 🆘 Troubleshooting

### FFmpeg Not Found
```powershell
# Download from: https://www.gyan.dev/ffmpeg/builds/
# Extract to: C:\ffmpeg
# Add to PATH: C:\ffmpeg\bin
# Restart PowerShell
```

### Node.js Errors
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules
Remove-Item -Recurse -Force node_modules

# Reinstall
npm install
```

### Port Already in Use
```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process
taskkill /PID <process-id> /F
```

---

## 📞 Getting Help

### Documentation
- `README.md` - Project overview
- `docs/INSTALLATION.md` - Step-by-step installation
- `docs/CLOUD_SOLUTIONS.md` - Cloud deployment guide

### Online Resources
- FFmpeg: https://ffmpeg.org/documentation.html
- Node.js: https://nodejs.org/docs/
- React: https://react.dev/
- Docker: https://docs.docker.com/

---

## ✨ You're Ready!

**Everything you need is already installed!** 🎉

Next steps:
1. Run `setup.ps1` to configure the project
2. Start the application in development mode
3. Add test streams and experiment
4. When ready for 16 streams, setup Oracle Cloud

**Your system is perfect for development and learning!**
