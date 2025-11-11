# Amagi Multi-View Stream Stitching - Free Cloud Solutions

## 🎯 Why Use Cloud Solutions?

With your i5-6200U laptop (8GB RAM), processing 16 concurrent video streams locally would be challenging. Cloud solutions provide:
- **More Processing Power** - Handle all 16 streams simultaneously
- **Better Stability** - Dedicated resources for video processing
- **Cost-Effective** - Use free tiers indefinitely
- **Scalability** - Easy to upgrade when needed

---

## ☁️ Free Cloud Solutions

### 1. **Oracle Cloud Free Tier** (HIGHLY RECOMMENDED) ⭐

**Why Oracle Cloud?**
- **FREE FOREVER** (not just trial)
- 4 ARM-based CPU cores + 24GB RAM
- More than enough for 16 streams
- No credit card required after initial verification

**Setup Steps:**

1. **Create Account**
   - Visit: https://www.oracle.com/cloud/free/
   - Sign up with email (credit card needed for verification, but never charged)
   - Get $300 free credits for 30 days PLUS always-free resources

2. **Launch ARM Instance**
   ```bash
   Shape: VM.Standard.A1.Flex
   OCPU: 4 cores
   Memory: 24 GB
   Image: Ubuntu 22.04
   Boot Volume: 100 GB
   ```

3. **Configure Instance**
   ```bash
   # SSH into your instance
   ssh ubuntu@<your-instance-ip>
   
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Docker
   curl -fsSL https://get.docker.com -o get-docker.sh
   sudo sh get-docker.sh
   sudo usermod -aG docker ubuntu
   
   # Install Docker Compose
   sudo apt install docker-compose -y
   
   # Install Git
   sudo apt install git -y
   ```

4. **Deploy Application**
   ```bash
   # Clone your repository
   git clone <your-repo-url>
   cd Amagi
   
   # Create environment file
   cp backend/.env.example backend/.env
   
   # Edit configuration
   nano backend/.env
   # Set your configurations
   
   # Start the application
   docker-compose up -d
   ```

5. **Configure Firewall**
   - In Oracle Cloud Console:
     - Go to Networking → Virtual Cloud Networks
     - Select your VCN → Security Lists
     - Add Ingress Rules:
       - Port 80 (HTTP)
       - Port 443 (HTTPS)
       - Port 3000 (API)
       - Port 1935 (RTMP)

6. **Access Your Application**
   ```
   http://<your-instance-public-ip>:3000
   ```

**Oracle Cloud Advantages:**
- ✅ 4 cores + 24GB RAM (FREE FOREVER)
- ✅ 100GB storage
- ✅ 10TB monthly bandwidth
- ✅ Can handle 16+ streams easily
- ✅ ARM architecture is very efficient

---

### 2. **AWS Free Tier** (12 Months Free)

**What You Get:**
- t2.micro instance (1 vCPU, 1GB RAM) - Free for 12 months
- 30GB storage
- 15GB bandwidth

**Limitations:**
- Only suitable for 2-4 streams (not 16)
- Free tier expires after 12 months
- Good for development/testing

**Setup:**
```bash
# Launch EC2 t2.micro instance
# Install Docker
sudo yum update -y
sudo yum install docker -y
sudo service docker start
sudo usermod -aG docker ec2-user

# Deploy your app
git clone <repo>
cd Amagi
docker-compose up -d
```

**Best Use:** Development and testing, or as a backup

---

### 3. **Google Cloud Platform Free Tier**

**What You Get:**
- e2-micro instance (2 vCPU, 1GB RAM)
- 30GB storage
- Free forever in specific regions

**Limitations:**
- Low RAM (1GB)
- Only good for 2-3 streams
- Better for development

---

### 4. **Cloudflare Stream** (Processing Offload)

**What It Does:**
- Free tier: 1000 minutes/month
- Handles transcoding and CDN
- No processing on your server

**Setup:**
```javascript
// Stream to Cloudflare, they handle processing
// Then pull the processed stream
const cloudflareConfig = {
  accountId: 'your-account-id',
  apiToken: 'your-token',
};
```

**Best Use:** Hybrid approach - combine with your local server

---

## 🚀 Recommended Architecture for Your System

### Option A: Hybrid (Best Balance)
```
┌─────────────────────────────────────────┐
│  Your Laptop (i5-6200U, 8GB RAM)        │
│  - Frontend Web Interface               │
│  - API Server                           │
│  - Process 2-4 streams locally          │
└─────────────┬───────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│  Oracle Cloud (ARM 4 cores, 24GB)       │
│  - Process remaining 12-14 streams      │
│  - Heavy FFmpeg processing              │
│  - Output HLS stream                    │
└─────────────────────────────────────────┘
```

### Option B: Full Cloud (Recommended for 16 streams)
```
┌─────────────────────────────────────────┐
│  Your Laptop                            │
│  - Just run the web browser             │
│  - Access cloud dashboard               │
└─────────────┬───────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│  Oracle Cloud (ARM 4 cores, 24GB)       │
│  - Frontend + Backend + FFmpeg          │
│  - Process ALL 16 streams               │
│  - Serve output                         │
└─────────────────────────────────────────┘
```

### Option C: Local Only (Limited)
```
┌─────────────────────────────────────────┐
│  Your Laptop (i5-6200U, 8GB RAM)        │
│  - Use 2x2 layout (max 4 streams)       │
│  - Lower resolution (1280x720)          │
│  - 25-30 FPS                            │
│  - 2000k bitrate                        │
└─────────────────────────────────────────┘
```

---

## 💻 Local Development Settings (Your Laptop)

Edit `backend/.env`:
```env
# Optimize for i5-6200U with 8GB RAM
MAX_STREAMS=4
DEFAULT_RESOLUTION=1280x720
DEFAULT_FRAMERATE=25
DEFAULT_BITRATE=2000k
DEFAULT_LAYOUT=2x2

# Disable hardware acceleration (your CPU doesn't have it)
ENABLE_HARDWARE_ACCEL=false

# Optional: Enable cloud offloading
ENABLE_CLOUD_PROCESSING=true
ORACLE_CLOUD_INSTANCE_URL=http://<your-oracle-ip>:3000
```

---

## 🎬 Step-by-Step: Deploy to Oracle Cloud

### 1. Create Oracle Account
- Go to https://cloud.oracle.com/
- Sign up (free, credit card for verification only)
- Activate always-free resources

### 2. Create Compute Instance
```bash
# In Oracle Console:
# 1. Compute → Instances → Create Instance
# 2. Name: amagi-stream-server
# 3. Image: Ubuntu 22.04
# 4. Shape: VM.Standard.A1.Flex (ARM)
# 5. OCPU: 4, Memory: 24GB
# 6. Add SSH keys
# 7. Create
```

### 3. Setup Server
```bash
# Connect to server
ssh ubuntu@<instance-ip>

# Install dependencies
sudo apt update
sudo apt install -y docker.io docker-compose git ffmpeg

# Add user to docker group
sudo usermod -aG docker ubuntu
newgrp docker

# Clone your project
git clone https://github.com/your-username/amagi-stream-stitching.git
cd amagi-stream-stitching

# Configure
cp backend/.env.example backend/.env
nano backend/.env
# Update settings for cloud deployment

# Start application
docker-compose up -d

# Check status
docker-compose ps
docker-compose logs -f
```

### 4. Configure Networking
```bash
# In Oracle Console:
# 1. Networking → Virtual Cloud Networks
# 2. Select your VCN
# 3. Security Lists → Default Security List
# 4. Add Ingress Rules:

Source: 0.0.0.0/0
Port: 80, 443, 3000, 1935
Protocol: TCP
```

### 5. Access Application
```
http://<oracle-instance-ip>:3000
```

---

## 📊 Cost Comparison

| Solution | Cost | Streams | Performance |
|----------|------|---------|-------------|
| **Oracle Cloud Free** | $0/month | 16+ | ⭐⭐⭐⭐⭐ |
| **AWS Free Tier** | $0/month (12mo) | 2-4 | ⭐⭐⭐ |
| **GCP Free Tier** | $0/month | 2-3 | ⭐⭐⭐ |
| **Your Laptop Only** | $0 | 4 | ⭐⭐ |
| **Hybrid** | $0 | 16 | ⭐⭐⭐⭐⭐ |

---

## 🎯 Final Recommendation

**For 16 Streams:**
1. ✅ Deploy on **Oracle Cloud Free Tier** (ARM instance)
2. ✅ Use your laptop just to access the web dashboard
3. ✅ Completely free, forever
4. ✅ Professional-grade performance

**For Learning/Development (4 Streams):**
1. ✅ Run locally on your laptop
2. ✅ Use optimized settings (720p, 25fps, 2000k bitrate)
3. ✅ Perfect for understanding the system

---

## 🆘 Need Help?

1. **Oracle Cloud Setup Issues:**
   - https://docs.oracle.com/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm

2. **FFmpeg Performance:**
   - Use lower resolution
   - Reduce framerate
   - Lower bitrate

3. **Out of Memory:**
   - Reduce MAX_STREAMS
   - Use cloud processing
   - Close other applications

---

**Ready to start? Go with Oracle Cloud - it's free and powerful! 🚀**
