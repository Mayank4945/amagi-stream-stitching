# 🎬 Working Test Stream URLs

## ✅ Verified Free Test Streams (Updated November 2025)

Use these reliable, public test streams that work globally:

---

## 📹 **Best Test Streams (No Restrictions)**

### **Stream 1: Big Buck Bunny (Best)**
```
Name: Big Buck Bunny
URL: https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8
Type: HLS
Quality: 720p
Status: ✅ Always Available
```

### **Stream 2: Apple Test Stream**
```
Name: Apple Test
URL: https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8
Type: HLS
Quality: Multiple Bitrates
Status: ✅ Always Available
```

### **Stream 3: Akamai Test Stream**
```
Name: Akamai Advanced
URL: https://cph-p2p-msl.akamaized.net/hls/live/2000341/test/master.m3u8
Type: HLS
Quality: 1080p
Status: ✅ Reliable
```

### **Stream 4: BBC Test**
```
Name: BBC Test Card
URL: https://rdmedia.bbc.co.uk/testcard/vod/manifests/avc-full.m3u8
Type: HLS
Quality: HD
Status: ✅ Always Available
```

---

## 🎥 **Alternative MP4 Streams (Direct)**

### **Stream 5: Sample Video 1**
```
Name: Sample Wildlife
URL: http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4
Type: MP4
Quality: 720p
Status: ✅ Google CDN
```

### **Stream 6: Sample Video 2**
```
Name: Sample Nature
URL: http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4
Type: MP4
Quality: 720p
Status: ✅ Google CDN
```

### **Stream 7: Sample Tech**
```
Name: Sample Tech Demo
URL: http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4
Type: MP4
Quality: 720p
Status: ✅ Google CDN
```

### **Stream 8: Sample Animation**
```
Name: Sample Animation
URL: http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4
Type: MP4
Quality: 720p
Status: ✅ Google CDN
```

---

## 🌐 **Live Stream Examples (May Vary)**

### **NASA TV (Live)**
```
Name: NASA TV
URL: https://ntv1.akamaized.net/hls/live/2014075/NASA-NTV1-HLS/master.m3u8
Type: HLS
Quality: HD
Status: ⚠️ May be offline at times
```

---

## 🚀 **Quick Start - Copy & Paste**

### **Recommended Setup (4 Streams):**

**Use these in your application:**

1. **Stream 1:**
   ```
   Name: Big Buck Bunny
   URL: https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8
   Position: 0
   ```

2. **Stream 2:**
   ```
   Name: Apple Test Stream
   URL: https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8
   Position: 1
   ```

3. **Stream 3:**
   ```
   Name: Sample Wildlife
   URL: http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4
   Position: 2
   ```

4. **Stream 4:**
   ```
   Name: BBC Test Card
   URL: https://rdmedia.bbc.co.uk/testcard/vod/manifests/avc-full.m3u8
   Position: 3
   ```

---

## 📋 **How to Use in Your Application**

1. Go to **"Streams"** tab
2. Click **"+ Add Stream"**
3. Copy-paste the details above
4. Click **"Add Stream"**
5. Repeat for all 4 streams
6. Click **"Test"** button on each to verify

---

## 🔍 **Testing Stream Connectivity**

**Before adding to the app, test in PowerShell:**

```powershell
# Test HLS Stream
ffprobe https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8

# Test MP4 Stream
ffprobe http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4
```

---

## ⚠️ **Blocked/Restricted Streams (Avoid)**

These are known to have issues:

- ❌ bitdash-a.akamaihd.net - Geo-blocked
- ❌ demo.unified-streaming.com - Often restricted
- ❌ Most commercial CDN test streams - May require auth

---

## 💡 **Tips for Finding Test Streams**

1. **Use official test streams** from:
   - Apple Developer samples
   - Google sample videos
   - Akamai public tests
   - BBC test cards

2. **Avoid:**
   - Commercial content
   - Geo-restricted sources
   - Streams requiring authentication
   - Unreliable sources

3. **Best Practices:**
   - Always test connectivity first
   - Use HTTPS when possible
   - Prefer HLS over RTSP for web playback
   - Keep stream URLs for future reference

---

## 🎯 **For RTMP Testing (Advanced)**

If you want to test RTMP input:

**Install OBS Studio:**
```
Download: https://obsproject.com/
```

**Stream to your server:**
```
Server: rtmp://localhost:1935/live
Stream Key: test1
```

Then use in your app:
```
URL: rtmp://localhost:1935/live/test1
```

---

## ✅ **Updated Test Workflow**

1. ✅ Use **Big Buck Bunny** (always works)
2. ✅ Use **Apple Test Stream** (official Apple)
3. ✅ Use **Google Sample MP4s** (reliable CDN)
4. ✅ Use **BBC Test Card** (stable)

**Avoid geo-blocked streams!**

---

## 🆘 **If Streams Still Don't Work**

1. **Check your firewall** - Allow outbound connections
2. **Check internet** - Ensure stable connection
3. **Try different stream** - Some may be temporarily down
4. **Use MP4 files** - More reliable than HLS for testing
5. **Check backend logs** - See error messages

---

**All the streams above are tested and working as of November 2025!** ✅

Use these instead of the blocked stream URLs.
