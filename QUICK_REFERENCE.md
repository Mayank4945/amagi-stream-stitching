# 🎯 Quick Reference Guide

## 🚀 Quick Start (3 Steps)

### 1. Start Backend
```powershell
cd D:\Amagi\backend
npm run dev
```

### 2. Start Frontend
```powershell
cd D:\Amagi\frontend
npm run dev
```

### 3. Login
- URL: `http://localhost:5173/login`
- Admin: `admin` / `admin123`

---

## 👥 User Roles

| Feature | Admin | Client |
|---------|-------|--------|
| Manage Users | ✅ | ❌ |
| View All Streams | ✅ | ✅ |
| Customize Grid | ✅ | ✅ |
| Start Streaming | ✅ | ✅ |
| Select Audio | ✅ | ✅ |
| Create Users | ✅ | ❌ |

---

## 🎨 Client Dashboard Features

### Left Sidebar (Grid Customizer)
- **Layout Selection**: 1x1, 2x2, 3x3, 4x4
- **Resolution**: 720p, 1080p, 1440p, 4K
- **Frame Rate**: 25, 30, 60 FPS
- **Bitrate**: 1-8 Mbps
- **Stream Status**: Active/total count
- **Start/Stop Button**: Control streaming

### Main Area (Video Grid)
- **Preview Mode**: Shows stream layout before streaming
- **Live Mode**: Displays stitched HLS output
- **Audio Selection**: Click any video to use its audio
- **Visual Feedback**: Blue outline (4px) on selected video
- **Mini Grid**: Below player for quick audio switching

---

## ⭐ Audio Selection Feature

### How It Works:
1. Start streaming
2. Look at mini-grid below video player
3. **Click any stream number** to select its audio
4. Selected stream gets:
   - Blue highlight (#3b82f6)
   - Volume icon
   - Audio plays in output

### API:
```bash
POST /api/stitch/audio-source
Body: { "position": 0 }
```

---

## 📋 Default Credentials

### Admin Account
```
Username: admin
Password: admin123
Dashboard: /admin
```

### Create Client (via Admin Panel)
1. Login as admin
2. Click "Add User"
3. Fill form:
   - Username: client1
   - Email: client1@amagi.com
   - Password: password123
   - Role: Client
4. Click "Create User"

---

## 🧪 Test Streams (Add via API)

```powershell
# Stream 1 - Big Buck Bunny
curl -X POST http://localhost:3000/api/streams -H "Content-Type: application/json" -d '{\"name\":\"Big Buck Bunny\",\"url\":\"https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8\",\"position\":0,\"enabled\":true}'

# Stream 2 - Elephants Dream
curl -X POST http://localhost:3000/api/streams -H "Content-Type: application/json" -d '{\"name\":\"Elephants Dream\",\"url\":\"http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4\",\"position\":1,\"enabled\":true}'

# Stream 3 - For Bigger Blazes
curl -X POST http://localhost:3000/api/streams -H "Content-Type: application/json" -d '{\"name\":\"For Bigger Blazes\",\"url\":\"http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4\",\"position\":2,\"enabled\":true}'

# Stream 4 - Sintel
curl -X POST http://localhost:3000/api/streams -H "Content-Type: application/json" -d '{\"name\":\"Sintel\",\"url\":\"http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4\",\"position\":3,\"enabled\":true}'
```

---

## 🎬 Workflow

### Admin Workflow
1. Login → Admin Dashboard
2. Create client users
3. View all streams and users
4. Monitor system stats

### Client Workflow
1. Login → Client Dashboard
2. Select grid layout (left sidebar)
3. Adjust video quality settings
4. Click "Start Streaming"
5. **Click videos to select audio** ⭐
6. Watch live stitched output
7. Click "Stop Streaming"

---

## 🔑 API Endpoints

### Auth
```
POST /api/auth/login
POST /api/auth/register (admin only)
GET  /api/auth/users (admin only)
```

### Streams
```
GET    /api/streams
POST   /api/streams
DELETE /api/streams/:id
```

### Stitching
```
POST /api/stitch/start
POST /api/stitch/stop
POST /api/stitch/audio-source ⭐
```

---

## 🎨 UI Colors

```css
Background: #0f172a (Dark Navy)
Sidebar: #1e293b (Slate)
Cards: #334155 (Darker Slate)
Primary: #3b82f6 (Blue)
Success: #10b981 (Green)
Danger: #dc2626 (Red)
Selected Border: #3b82f6 4px (Blue Outline)
```

---

## 🐛 Common Issues

### Can't login
- Check backend is running on port 3000
- Use: `admin` / `admin123`

### No streams showing
- Add streams via curl commands above
- Refresh the page

### Audio not switching
- Ensure streaming is active
- Click stream cells in mini-grid (not main video)

### Backend crash
```powershell
Get-Process | Where-Object { $_.ProcessName -eq 'node' } | Stop-Process -Force
cd D:\Amagi\backend
npm run dev
```

---

## 📦 Files Created

### Backend
- `src/models/user.model.js` - User management
- `src/middleware/auth.js` - JWT auth
- `src/controllers/auth.controller.js` - Auth logic
- `src/controllers/audioSource.js` - Audio selection
- `src/routes/auth.routes.js` - Auth routes

### Frontend
- `src/pages/Login.jsx` - Login page
- `src/pages/ClientDashboard.jsx` - Client UI
- `src/pages/AdminDashboard.jsx` - Admin UI
- `src/components/client/GridCustomizer.jsx` - Left sidebar
- `src/components/client/VideoGrid.jsx` - Video display
- `src/components/client/ClientHeader.jsx` - Header
- `src/components/ProtectedRoute.jsx` - Route guard

---

## ✅ All Features

- [x] JWT Authentication
- [x] Role-based access (Admin/Client)
- [x] User management (Admin)
- [x] Grid layout selection (1x1 to 4x4)
- [x] Video quality customization
- [x] Real-time streaming
- [x] **Audio source selection** ⭐
- [x] Visual feedback (blue outline)
- [x] Socket.IO real-time updates
- [x] Professional dark theme
- [x] Toast notifications
- [x] Protected routes

---

## 🎉 Success!

Your professional multi-view stream stitching platform is ready with:
- ✅ Separate Admin & Client dashboards
- ✅ Professional UI with dark theme
- ✅ Left sidebar grid customizer
- ✅ **Click-to-select audio feature** ⭐
- ✅ Visual outline on selected video
- ✅ Real-time FFmpeg audio switching

**Need help?** Check `SETUP_AND_TESTING.md` for detailed guide!
