# 🧪 Testing Guide - Amagi Stream Stitching Platform

## ✅ Quick Test Steps

### Step 1: Verify Servers are Running

**Backend (Terminal: node):**
- Should see: "🚀 Backend API Server running on port 3000"
- Should see: "📡 RTMP Server running on port 1935"

**Frontend (Terminal: esbuild):**
- Should see: "VITE ready in XXX ms"
- Should see: "Local: http://localhost:5173"

---

### Step 2: Open the Application

**Open your browser and go to:**
```
http://localhost:5173
```

You should see:
- ✅ Header with "Amagi Stream Stitching" logo
- ✅ Navigation tabs: Dashboard, Streams, Monitor, Control
- ✅ Dashboard showing system information

---

### Step 3: Test Backend API

**Open a new PowerShell terminal and test:**

```powershell
# Test 1: Health Check
curl http://localhost:3000/api/health

# Expected: {"status":"healthy","timestamp":"...","uptime":...}
```

```powershell
# Test 2: System Health
curl http://localhost:3000/api/health/system

# Expected: System information with CPU, memory, etc.
```

```powershell
# Test 3: Get Streams (should be empty initially)
curl http://localhost:3000/api/streams

# Expected: {"success":true,"count":0,"data":[]}
```

---

### Step 4: Add Your First Test Stream

**In the browser:**

1. **Click "Streams" tab**

2. **Click "+ Add Stream" button**

3. **Fill in the form:**
   ```
   Stream Name: Big Buck Bunny
   Stream URL: https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8
   Position: 0
   Enable stream: ✓ (checked)
   ```

4. **Click "Add Stream"**

5. **You should see:**
   - ✅ Success notification
   - ✅ Stream appears in the list
   - ✅ Green "Enabled" badge

6. **Click "🔍 Test" button**
   - Should show "Stream is accessible" ✅

---

### Step 5: Add More Test Streams

**Add 2-3 more streams for testing:**

**Stream 2:**
```
Name: Sintel
URL: https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8
Position: 1
```

**Stream 3:**
```
Name: Tears of Steel
URL: https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8
Position: 2
```

**Stream 4:**
```
Name: Test Pattern
URL: http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4
Position: 3
```

---

### Step 6: Configure Stitching

1. **Click "Control" tab**

2. **Set Configuration (Optimized for your i5-6200U):**
   ```
   Layout: 2x2
   Resolution: 1280x720
   Frame Rate: 30
   Bitrate: 2000k
   ```

3. **Verify you have enabled streams:**
   - Should show "Active Streams: X / X" (at least 1)

---

### Step 7: Start Stream Stitching

1. **Click "▶️ Start Stitching" button**

2. **Wait for confirmation:**
   - You should see success notification
   - Status should change to "● Running"
   - Output URL should appear

3. **Check backend terminal:**
   - Should see FFmpeg process starting
   - Should see logs about processing

**Expected output in backend terminal:**
```
[INFO] Starting stitching with X streams
FFmpeg process started
Processing: frames, fps, kbps
```

---

### Step 8: Monitor the Output

1. **Click "Monitor" tab**

2. **You should see:**
   - Video player loads
   - Stitched stream starts playing (may take 5-10 seconds)
   - All your input streams in a grid layout

3. **If video doesn't play immediately:**
   - Wait 10-15 seconds for FFmpeg to generate HLS segments
   - Refresh the page
   - Check backend terminal for any errors

---

### Step 9: Test Snapshot Feature

1. **Go back to "Control" tab**

2. **Click "📸 Take Snapshot"**

3. **Should:**
   - Show success notification
   - Open snapshot in new tab
   - See current stitched frame

---

### Step 10: Stop Stitching

1. **Click "⏹️ Stop Stitching"**

2. **Verify:**
   - Status changes to "○ Stopped"
   - Success notification appears
   - Backend terminal shows process terminated

---

## 🧪 Advanced Testing

### Test Stream Management API

**Add stream via API:**
```powershell
curl -X POST http://localhost:3000/api/streams `
  -H "Content-Type: application/json" `
  -d '{
    "name": "API Test Stream",
    "url": "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
    "position": 4,
    "enabled": true
  }'
```

**Update stream:**
```powershell
curl -X PUT http://localhost:3000/api/streams/<stream-id> `
  -H "Content-Type: application/json" `
  -d '{
    "name": "Updated Name",
    "enabled": false
  }'
```

**Delete stream:**
```powershell
curl -X DELETE http://localhost:3000/api/streams/<stream-id>
```

---

### Test Stitch Control API

**Start stitching via API:**
```powershell
curl -X POST http://localhost:3000/api/stitch/start `
  -H "Content-Type: application/json" `
  -d '{
    "layout": "2x2",
    "resolution": "1280x720",
    "framerate": 30,
    "bitrate": "2000k"
  }'
```

**Get status:**
```powershell
curl http://localhost:3000/api/stitch/status
```

**Stop stitching:**
```powershell
curl -X POST http://localhost:3000/api/stitch/stop
```

---

## 🔍 Troubleshooting During Testing

### Issue 1: Stream URLs Not Working
**Solution:**
- Use the provided test URLs above
- Check your internet connection
- Some URLs might be geo-restricted
- Try a different test stream

### Issue 2: Video Not Playing in Monitor
**Cause:** HLS segments take time to generate

**Solution:**
1. Wait 15-20 seconds after starting stitching
2. Refresh the Monitor page
3. Check browser console (F12) for errors
4. Verify backend terminal shows FFmpeg is processing

### Issue 3: High CPU Usage
**Expected:** 40-60% CPU usage with 4 streams

**If CPU > 80%:**
1. Reduce to 2 streams
2. Lower resolution to 960x540
3. Reduce framerate to 25 FPS
4. Lower bitrate to 1000k

### Issue 4: "Failed to start stitching"
**Check:**
- At least 1 stream is enabled
- Backend terminal for error messages
- Verify FFmpeg is accessible: `ffmpeg -version`

### Issue 5: Port Already in Use
```powershell
# Find and kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <process-id> /F

# Find and kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID <process-id> /F
```

---

## ✅ Test Checklist

Mark off as you test:

- [ ] Backend server started successfully
- [ ] Frontend server started successfully
- [ ] Browser opens application at localhost:5173
- [ ] Dashboard shows system information
- [ ] Health API endpoints respond
- [ ] Added first test stream
- [ ] Stream connectivity test passes
- [ ] Added 2-4 test streams total
- [ ] All streams show as "Enabled"
- [ ] Configured stitching settings
- [ ] Started stitching successfully
- [ ] Monitor shows stitched video output
- [ ] Video plays in grid layout
- [ ] Took a snapshot successfully
- [ ] Stopped stitching successfully
- [ ] WebSocket updates work (real-time changes)
- [ ] Can add/edit/delete streams
- [ ] Dashboard updates with accurate metrics

---

## 📊 Expected Performance (Your System)

With 4 streams at 720p:
- **CPU Usage:** 40-60%
- **RAM Usage:** 4-6 GB
- **Network:** ~15-20 Mbps
- **Startup Time:** 5-10 seconds
- **HLS Segment Generation:** 10-15 seconds

---

## 🎬 Quick Test Workflow

**5-Minute Quick Test:**

1. ✅ Open http://localhost:5173
2. ✅ Add 2 test streams from the URLs above
3. ✅ Test connectivity on each stream
4. ✅ Go to Control tab
5. ✅ Set: 2x2, 720p, 30fps, 2000k
6. ✅ Click Start Stitching
7. ✅ Go to Monitor tab
8. ✅ Wait 15 seconds, see video playing
9. ✅ Take a snapshot
10. ✅ Stop stitching

**✨ If all 10 steps work - Your system is fully functional!**

---

## 📹 Video Output Details

**Output Format:** HLS (HTTP Live Streaming)
**Playlist URL:** http://localhost:3000/output/playlist.m3u8
**Segment Files:** Located in `backend/storage/output/`

**You can also play the output in:**
- VLC Media Player (File → Open Network Stream)
- FFplay: `ffplay http://localhost:3000/output/playlist.m3u8`
- Any HLS-compatible player

---

## 🎯 Success Indicators

**You know it's working when:**

1. ✅ Backend terminal shows FFmpeg processing logs
2. ✅ Frontend shows "● Running" status
3. ✅ Monitor tab displays video grid
4. ✅ All input streams visible in grid
5. ✅ No errors in browser console (F12)
6. ✅ CPU usage is stable (not 100%)
7. ✅ Output HLS files in storage/output/

---

## 🚀 Next Steps After Testing

Once everything works:

1. **Experiment with Layouts:**
   - Try 1x1, 2x2, 3x3 layouts
   - See how performance changes

2. **Adjust Quality:**
   - Test different resolutions
   - Try various framerates and bitrates

3. **Monitor Resources:**
   - Watch CPU/RAM in Task Manager
   - Find optimal settings for your system

4. **Read Documentation:**
   - Explore the codebase
   - Understand the architecture
   - Plan customizations

5. **Plan Cloud Deployment:**
   - Read `docs/CLOUD_SOLUTIONS.md`
   - Setup Oracle Cloud for 16 streams
   - Deploy to production

---

**Happy Testing! 🎉**

If you encounter any issues, check the backend terminal logs and browser console for error messages.
