# 🚀 Quick Start Guide - Amagi Stream Stitching Platform

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js v18+ (You have v20.11.1)
- ✅ FFmpeg (You have v8.0)
- ✅ Git (You have v2.44.0)
- ✅ Docker (You have v27.4.0)
- ⚠️ Python (Optional - not found in PATH)

---

## 🎯 Installation Steps

### Step 1: Navigate to Project Directory
```powershell
cd d:\Amagi
```

### Step 2: Setup Backend

```powershell
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
Copy-Item .env.example .env

# Edit .env file (optional - defaults work fine)
notepad .env

# Go back to root
cd ..
```

### Step 3: Setup Frontend

```powershell
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Go back to root
cd ..
```

### Step 4: Create Storage Directories

```powershell
# Create required directories
New-Item -ItemType Directory -Force -Path "backend\storage\output"
New-Item -ItemType Directory -Force -Path "backend\storage\logs"
New-Item -ItemType Directory -Force -Path "backend\storage\videos"
New-Item -ItemType Directory -Force -Path "backend\storage\temp"
New-Item -ItemType Directory -Force -Path "backend\storage\media"
```

---

## 🚀 Running the Application

### Option 1: Development Mode (Recommended for Learning)

**Terminal 1 - Backend:**
```powershell
cd d:\Amagi\backend
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
cd d:\Amagi\frontend
npm run dev
```

**Access Application:**
- Frontend Dashboard: http://localhost:5173
- Backend API: http://localhost:3000
- API Health: http://localhost:3000/api/health

---

### Option 2: Docker (Production-Like)

```powershell
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

**Access Application:**
- Full Application: http://localhost
- Direct Backend: http://localhost:3000

---

## 📋 First-Time Setup Checklist

### 1. Verify Installation
```powershell
# Check backend
cd backend
npm list

# Check frontend
cd frontend
npm list
```

### 2. Test FFmpeg
```powershell
ffmpeg -version
```

### 3. Test API
```powershell
# Open browser or use curl
curl http://localhost:3000/api/health
```

---

## 🎬 Using the Application

### Adding Your First Stream

1. **Start the Application**
   - Open http://localhost:5173

2. **Go to "Streams" Tab**
   - Click "+ Add Stream"

3. **Add a Test Stream**
   ```
   Name: Test Camera 1
   URL: https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8
   Position: 0
   Enabled: ✓
   ```

4. **Add More Streams** (optional)
   - Use different test stream URLs
   - Or use your own RTMP/RTSP sources

### Starting Stream Stitching

1. **Go to "Control" Tab**

2. **Configure Settings**
   - Layout: 2x2 (for your laptop)
   - Resolution: 1280x720
   - Framerate: 30
   - Bitrate: 2000k

3. **Click "Start Stitching"**

4. **View Output**
   - Go to "Monitor" Tab
   - See the stitched stream

---

## 🧪 Test Stream URLs (Free)

Use these public test streams to try the application:

```
# Big Buck Bunny (Stable)
https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8

# Sintel
https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8

# Elephants Dream
https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8

# Test Pattern
http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4
```

---

## ⚡ Performance Optimization (For Your i5-6200U)

### Recommended Settings for 4 Streams:
```env
MAX_STREAMS=4
DEFAULT_RESOLUTION=1280x720
DEFAULT_FRAMERATE=25
DEFAULT_BITRATE=2000k
DEFAULT_LAYOUT=2x2
ENABLE_HARDWARE_ACCEL=false
```

### Tips:
1. **Close unnecessary applications** while running
2. **Use 2x2 layout** maximum (4 streams)
3. **Lower resolution** if experiencing lag
4. **Monitor CPU usage** in Task Manager
5. **Consider Oracle Cloud** for more streams

---

## 🐛 Troubleshooting

### Backend Won't Start
```powershell
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Kill the process if needed
taskkill /PID <process-id> /F

# Try again
cd backend
npm run dev
```

### Frontend Won't Start
```powershell
# Check if port 5173 is in use
netstat -ano | findstr :5173

# Kill the process if needed
taskkill /PID <process-id> /F

# Try again
cd frontend
npm run dev
```

### FFmpeg Not Found
```powershell
# Verify FFmpeg installation
ffmpeg -version

# If not working, add to PATH:
# 1. Search "Environment Variables" in Windows
# 2. Edit "Path" variable
# 3. Add FFmpeg bin directory
# 4. Restart PowerShell
```

### High CPU Usage
```powershell
# Reduce settings in backend/.env
MAX_STREAMS=2
DEFAULT_RESOLUTION=960x540
DEFAULT_FRAMERATE=25
DEFAULT_BITRATE=1000k
```

### Streams Not Loading
1. **Check stream URLs** - must be accessible
2. **Test with provided test URLs** first
3. **Check firewall settings**
4. **View console logs** for errors

---

## 📊 System Monitoring

### Check Application Status
```powershell
# Backend logs
cd backend
npm run dev
# Watch the console output

# Frontend logs
cd frontend
npm run dev
# Watch the console output
```

### Monitor System Resources
- Open **Task Manager** (Ctrl+Shift+Esc)
- Monitor CPU, RAM, and Network usage
- If CPU > 80%, reduce streams or resolution

---

## 🎓 Next Steps

### Learn the System
1. ✅ Start with 1-2 test streams
2. ✅ Try different layouts
3. ✅ Test various resolutions
4. ✅ Experiment with settings

### Scale Up
1. 📚 Read `docs/CLOUD_SOLUTIONS.md`
2. ☁️ Setup Oracle Cloud Free Tier
3. 🚀 Deploy for 16 streams
4. 🌐 Add custom domain

### Customize
1. 🎨 Modify frontend styles
2. 🔧 Add new features
3. 📊 Enhance monitoring
4. 🔐 Add authentication

---

## 📞 Support

### Documentation
- README.md - Overview and features
- CLOUD_SOLUTIONS.md - Cloud deployment
- API_REFERENCE.md - API documentation (coming soon)

### Resources
- FFmpeg Documentation: https://ffmpeg.org/documentation.html
- Node.js Docs: https://nodejs.org/docs/
- React Docs: https://react.dev/

---

## ✅ Quick Reference Commands

```powershell
# Start Development
cd backend && npm run dev          # Terminal 1
cd frontend && npm run dev         # Terminal 2

# Start Docker
docker-compose up -d

# View Logs
docker-compose logs -f

# Stop Docker
docker-compose down

# Install Dependencies
cd backend && npm install
cd frontend && npm install

# Run Tests
cd backend && npm test

# Build for Production
cd frontend && npm run build
```

---

**You're all set! 🎉**

Start with 2-4 test streams on your laptop, then move to Oracle Cloud for full 16-stream production setup!
