# 🚀 GitHub Repository Setup Guide

## Step 1: Create Repository on GitHub

1. Go to https://github.com
2. Click the **"+"** icon in top right → **"New repository"**
3. Fill in the details:
   - **Repository name**: `amagi-stream-stitching`
   - **Description**: `Enterprise-grade multi-view stream stitching platform with FFmpeg. Supports up to 16 simultaneous video streams with real-time monitoring.`
   - **Visibility**: Choose **Public** or **Private**
   - ⚠️ **DO NOT** initialize with README, .gitignore, or license (we already have these)
4. Click **"Create repository"**

## Step 2: Connect Local Repository to GitHub

After creating the repository on GitHub, you'll see a page with setup instructions. Use the commands below:

### Option A: If you see the "Quick setup" page

Copy your repository URL (it will look like):
```
https://github.com/YOUR_USERNAME/amagi-stream-stitching.git
```

Then run these commands in PowerShell:

```powershell
# Navigate to project directory
cd D:\Amagi

# Add GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/amagi-stream-stitching.git

# Rename branch to main (GitHub default)
git branch -M main

# Push code to GitHub
git push -u origin main
```

### Option B: Using SSH (Recommended for frequent pushes)

If you have SSH keys set up:

```powershell
# Add remote with SSH
git remote add origin git@github.com:YOUR_USERNAME/amagi-stream-stitching.git

# Rename branch to main
git branch -M main

# Push code
git push -u origin main
```

## Step 3: Verify Upload

1. Refresh your GitHub repository page
2. You should see all 48 files uploaded
3. The README.md should display automatically

## 📋 Complete Command Summary

```powershell
# 1. Navigate to project
cd D:\Amagi

# 2. Check Git status
git status

# 3. Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/amagi-stream-stitching.git

# 4. Verify remote
git remote -v

# 5. Rename branch to main
git branch -M main

# 6. Push to GitHub
git push -u origin main
```

## 🔑 Authentication Options

### HTTPS Authentication

When you push, GitHub will ask for credentials:
- **Username**: Your GitHub username
- **Password**: Use a **Personal Access Token** (not your GitHub password)

**To create a Personal Access Token:**
1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name: "Amagi Stream Stitching"
4. Select scopes: `repo` (full control of private repositories)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)
7. Use this token as your password when pushing

### SSH Authentication (Easier for future pushes)

If you haven't set up SSH keys:

```powershell
# Generate SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"

# Copy the public key
cat ~/.ssh/id_ed25519.pub

# Add the key to GitHub:
# 1. Go to GitHub → Settings → SSH and GPG keys
# 2. Click "New SSH key"
# 3. Paste your public key
# 4. Click "Add SSH key"
```

## 📁 Repository Structure on GitHub

After uploading, your repository will have:

```
amagi-stream-stitching/
├── 📄 README.md (Main documentation)
├── 📄 LICENSE (MIT License)
├── 📄 CONTRIBUTING.md (Contribution guidelines)
├── 📄 .gitignore (Git ignore rules)
├── 📁 backend/ (Node.js API server)
├── 📁 frontend/ (React dashboard)
├── 📁 docker/ (Docker configurations)
├── 📁 docs/ (Additional documentation)
└── 📜 setup.ps1 (Windows setup script)
```

## 🎨 Add GitHub Repository Badges (Optional)

Add these to the top of your README.md for a professional look:

```markdown
![Node.js](https://img.shields.io/badge/Node.js-20.x-green)
![React](https://img.shields.io/badge/React-18.x-blue)
![FFmpeg](https://img.shields.io/badge/FFmpeg-8.0-orange)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20Linux%20%7C%20macOS-lightgrey)
```

## 🔄 Future Updates

After initial push, to update your repository:

```powershell
# Make your changes, then:
git add .
git commit -m "feat: add new feature"
git push
```

## 🌟 GitHub Features to Enable

1. **Enable Issues**: Settings → Features → Issues ✅
2. **Enable Discussions**: Settings → Features → Discussions ✅
3. **Add Topics**: Add topics like: `ffmpeg`, `video-streaming`, `nodejs`, `react`, `real-time`, `websocket`
4. **Create Releases**: Use tags for version releases (v1.0.0, v1.1.0, etc.)

## 📊 Repository Settings Recommendations

### Branch Protection (for main branch)

1. Go to Settings → Branches
2. Add rule for `main` branch:
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass before merging

### About Section

Fill in:
- **Description**: Enterprise-grade multi-view stream stitching platform
- **Website**: (if you deploy it)
- **Topics**: ffmpeg, video-streaming, nodejs, react, websocket, hls, rtmp

## ✅ Checklist

- [ ] Created repository on GitHub
- [ ] Added remote origin
- [ ] Pushed code to GitHub
- [ ] Verified all files uploaded
- [ ] README.md displays correctly
- [ ] Added repository description and topics
- [ ] Enabled Issues and Discussions
- [ ] (Optional) Set up branch protection
- [ ] (Optional) Added badges to README

## 🎉 Success!

Your project is now on GitHub! Share the link:
```
https://github.com/YOUR_USERNAME/amagi-stream-stitching
```

## 📞 Troubleshooting

### "Permission denied (publickey)"
→ Set up SSH keys or use HTTPS with Personal Access Token

### "Repository not found"
→ Check that the remote URL is correct: `git remote -v`

### "Updates were rejected"
→ Pull first: `git pull origin main --rebase`, then push

### Large file errors
→ Check .gitignore includes node_modules/ and storage/

---

**Need Help?** 
- GitHub Docs: https://docs.github.com
- Git Documentation: https://git-scm.com/doc
