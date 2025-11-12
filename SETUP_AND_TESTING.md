# 🚀 Admin-Client Separation Setup Guide

## ✅ What's Been Completed

### Backend Features:
- ✅ JWT Authentication & Authorization
- ✅ User Management (Admin only)
- ✅ Audio Source Selection API
- ✅ Role-based Access Control

### Frontend Features:
- ✅ Login Page with role-based redirect
- ✅ Admin Dashboard (user & stream management)
- ✅ Client Dashboard (professional streaming interface)
- ✅ Grid Customizer (left sidebar)
- ✅ Video Grid with audio selection
- ✅ Protected Routes
- ✅ Real-time Socket.IO integration

---

## 📦 Installation Steps

### 1. Install Backend Dependencies

```powershell
cd D:\Amagi\backend
npm install bcryptjs jsonwebtoken
```

### 2. Install Frontend Dependencies

```powershell
cd D:\Amagi\frontend
# All dependencies already in package.json
npm install
```

### 3. Start Both Servers

**Terminal 1 - Backend:**
```powershell
cd D:\Amagi\backend
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
cd D:\Amagi\frontend
npm run dev
```

---

## 👤 Default User Accounts

### Admin Account:
```
Username: admin
Password: admin123
Role: admin
Access: Full system control
```

### Create Client Account:
You need to create client users through the admin panel or API.

---

## 🧪 Testing Guide

### Step 1: Admin Login & Setup

1. **Login as Admin**
   - Go to: `http://localhost:5173/login`
   - Username: `admin`
   - Password: `admin123`
   - You'll be redirected to: `http://localhost:5173/admin`

2. **Create a Client User**
   - Click "Add User" button
   - Fill in form:
     ```
     Username: client1
     Email: client1@amagi.com
     Password: password123
     Role: Client
     ```
   - Click "Create User"

3. **Verify User Created**
   - You should see the new user in the user management table

4. **View Streams**
   - Scroll down to see all available streams
   - Check stream status (enabled/disabled)

5. **Logout**
   - Click "Logout" button in top-right

---

### Step 2: Client Login & Streaming

1. **Login as Client**
   - Go to: `http://localhost:5173/login`
   - Username: `client1`
   - Password: `password123`
   - You'll be redirected to: `http://localhost:5173/client`

2. **Customize Grid Layout**
   - **Left Sidebar** shows Grid Customizer
   - Select layout type: Click on 2x2, 3x3, or 4x4
   - Adjust video quality:
     - Resolution: Choose 720p, 1080p, or 4K
     - Frame Rate: 25, 30, or 60 FPS
     - Bitrate: 1-8 Mbps
   - View stream status in the status card

3. **Add Test Streams** (Do this first!)
   
   Open new terminal and run:
   ```powershell
   # Add Stream 1
   curl -X POST http://localhost:3000/api/streams `
     -H "Content-Type: application/json" `
     -d '{\"name\":\"Big Buck Bunny\",\"url\":\"https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8\",\"position\":0,\"enabled\":true}'

   # Add Stream 2
   curl -X POST http://localhost:3000/api/streams `
     -H "Content-Type: application/json" `
     -d '{\"name\":\"Elephants Dream\",\"url\":\"http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4\",\"position\":1,\"enabled\":true}'

   # Add Stream 3
   curl -X POST http://localhost:3000/api/streams `
     -H "Content-Type: application/json" `
     -d '{\"name\":\"For Bigger Blazes\",\"url\":\"http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4\",\"position\":2,\"enabled\":true}'

   # Add Stream 4
   curl -X POST http://localhost:3000/api/streams `
     -H "Content-Type: application/json" `
     -d '{\"name\":\"Sintel\",\"url\":\"http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4\",\"position\":3,\"enabled\":true}'
   ```

4. **Start Streaming**
   - Click the green **"Start Streaming"** button
   - Wait 10-15 seconds for FFmpeg to initialize
   - You'll see the stitched video output

5. **Select Audio Source** ⭐ (NEW FEATURE!)
   - Look at the mini grid below the video player
   - **Click on any stream number** to select its audio
   - The selected stream will:
     - Show a **blue highlight**
     - Display a volume icon
     - Its audio will play in the output
   - Try clicking different streams to switch audio sources!

6. **Monitor Live Stream**
   - Video plays automatically with controls
   - You can pause, adjust volume, fullscreen
   - Stream info shows in the header (LIVE indicator)

7. **Stop Streaming**
   - Click the red **"Stop Streaming"** button
   - Video will stop and you'll return to preview mode

---

## 🎯 Key Features to Test

### ✅ Authentication
- [x] Login page redirects based on role
- [x] Admin can access `/admin`
- [x] Client can access `/client`
- [x] Unauthorized users are redirected to login
- [x] Logout clears session and redirects

### ✅ Admin Dashboard
- [x] View all users
- [x] Create new users (client/admin)
- [x] Delete users (except self)
- [x] View all streams
- [x] See stream status (enabled/disabled)
- [x] View statistics (total users, streams, active streams)

### ✅ Client Dashboard
- [x] Select grid layout (1x1, 2x2, 3x3, 4x4)
- [x] Adjust video quality settings
- [x] View stream status
- [x] Start/stop streaming
- [x] **Click videos to select audio source** ⭐
- [x] See visual feedback (blue outline on selected)
- [x] Real-time audio switching

### ✅ Audio Selection Feature ⭐
- [x] Click any video cell to use its audio
- [x] Selected video shows 4px blue border
- [x] Audio switches instantly
- [x] Socket.IO notifies all connected clients
- [x] Works during live streaming

---

## 🎨 UI/UX Features

### Professional Dark Theme
- Background: `#0f172a` (Navy)
- Sidebar: `#1e293b` (Slate)
- Cards: `#334155` (Darker Slate)

### Visual Feedback
- **Selected Video**: 4px blue border (#3b82f6)
- **Hover Effects**: Opacity changes
- **Loading States**: Disabled buttons
- **Toast Notifications**: Success/Error messages

### Responsive Design
- Left sidebar: Fixed 360px
- Main content: Flexible
- Grid adapts to layout selection

---

## 🔧 API Endpoints Reference

### Authentication
```
POST /api/auth/login
POST /api/auth/register (admin only)
GET  /api/auth/profile
GET  /api/auth/users (admin only)
PUT  /api/auth/users/:id
DELETE /api/auth/users/:id (admin only)
```

### Audio Selection ⭐
```
POST /api/stitch/audio-source
Body: { "position": 0 }
```

### Streams
```
GET    /api/streams
POST   /api/streams
PUT    /api/streams/:id
DELETE /api/streams/:id
GET    /api/streams/:id/test
```

### Stitching
```
POST /api/stitch/start
POST /api/stitch/stop
GET  /api/stitch/status
PUT  /api/stitch/config
GET  /api/stitch/layouts
```

---

## 🐛 Troubleshooting

### Backend won't start
```powershell
# Kill any existing node processes
Get-Process | Where-Object { $_.ProcessName -eq 'node' } | Stop-Process -Force

# Restart
cd D:\Amagi\backend
npm run dev
```

### Frontend shows blank page
- Check browser console for errors
- Verify backend is running on port 3000
- Clear browser cache and reload

### Can't login
- Verify backend is running
- Check console for API errors
- Try default credentials: `admin` / `admin123`

### Audio not switching
- Ensure streaming is active
- Check that streams have audio tracks
- Look for FFmpeg errors in backend terminal

### Video grid not showing
- Add streams first using curl commands above
- Refresh the page
- Check streams are enabled in admin panel

---

## 📊 Architecture Flow

```
User Login
    ↓
Role Check (JWT)
    ↓
Admin → Admin Dashboard (/admin)
    - Manage users
    - View streams
    - System stats
    
Client → Client Dashboard (/client)
    - Customize grid layout
    - Select video quality
    - Start/stop streaming
    - Click videos to select audio ⭐
    ↓
FFmpeg Processing
    - Stitch multiple streams
    - Map selected audio source
    - Output HLS stream
    ↓
HLS Player (Browser)
    - Play stitched video
    - Display selected audio
```

---

## 🎓 User Roles & Permissions

### Admin
- ✅ Full system access
- ✅ Create/delete users
- ✅ View all streams
- ✅ Access admin dashboard
- ✅ Can also access client dashboard

### Client
- ✅ Access client dashboard only
- ✅ Customize streaming settings
- ✅ Start/stop streaming
- ✅ Select audio sources
- ❌ Cannot manage users
- ❌ Cannot access admin panel

---

## 🚀 Next Steps

1. **Test all features** following this guide
2. **Create multiple client accounts** for testing
3. **Try different grid layouts** (1x1 to 4x4)
4. **Test audio switching** with different streams
5. **Monitor real-time updates** via Socket.IO
6. **Check admin dashboard** user management

---

## 💡 Tips

- **Audio Selection**: Click stream cells in the mini-grid below video player
- **Blue Outline**: Indicates which stream's audio is playing
- **Settings Lock**: Video settings are disabled during streaming (by design)
- **Real-time**: All changes notify connected clients via Socket.IO
- **Performance**: Use 2x2 layout with 720p for best performance on i5-6200U

---

## 🎉 Success Criteria

You've successfully set up the system when:
- [x] Can login as admin and client
- [x] Admin dashboard shows users and streams
- [x] Client can select grid layouts
- [x] Streaming starts and shows video
- [x] **Clicking videos changes audio source** ⭐
- [x] Blue outline appears on selected video
- [x] Toast notifications appear for all actions
- [x] Logout works and redirects to login

Enjoy your professional multi-view stream stitching platform! 🎬✨
