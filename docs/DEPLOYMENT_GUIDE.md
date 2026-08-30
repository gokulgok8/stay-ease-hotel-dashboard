# Deployment & Git Publication Guide — StayEase

**Assessment 1 — Project Development & AI Integration**  
**Project**: StayEase Luxury Hotel Management Dashboard  

This guide provides step-by-step instructions for publishing the StayEase project to **Git/GitHub** and deploying it for free on **Vercel**, **Netlify**, or **GitHub Pages**.

---

## 1. Git & GitHub Publication Instructions

### Prerequisites:
- Git installed on your system (`git --version`)
- A GitHub account ([https://github.com](https://github.com))

### Step 1: Initialize Git Repository
Open your terminal in the project directory (`stayease-hotel-dashboard`):
```bash
# Navigate to project root
cd stayease-hotel-dashboard

# Initialize git
git init
```

### Step 2: Create a `.gitignore` File
Ensure a `.gitignore` file exists with the following contents:
```
# Dependency and OS files
node_modules/
.DS_Store
Thumbs.db
*.log
.env
```

### Step 3: Stage and Commit Files
```bash
# Stage all files
git add .

# Create initial commit
git commit -m "feat: complete StayEase AI Hotel Management System with Copilot and OCR Analyzer"
```

### Step 4: Push to GitHub
1. Create a new repository on GitHub named `stayease-hotel-dashboard` (Public or Private).
2. Run the following commands:
```bash
# Rename branch to main
git branch -M main

# Add remote repository URL (replace with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/stayease-hotel-dashboard.git

# Push code to GitHub
git push -u origin main
```

---

## 2. Free Platform Deployment Options

Because StayEase is built as a zero-dependency static Single Page Application (SPA), it can be deployed on any free static hosting platform in under 60 seconds.

---

### Option A: Deploy on Vercel (Recommended ⚡)

**Method 1: Via Vercel CLI**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy directly from terminal
vercel --prod
```

**Method 2: Via Vercel Web Dashboard**
1. Go to [https://vercel.com](https://vercel.com) and log in with GitHub.
2. Click **"Add New..."** ➔ **"Project"**.
3. Select your `stayease-hotel-dashboard` repository.
4. Keep the default settings (Framework Preset: *Other*, Root Directory: `./`).
5. Click **"Deploy"**.
6. Your live URL will be generated instantly (e.g. `https://stayease-hotel-dashboard.vercel.app`).

---

### Option B: Deploy on Netlify 🌐

**Method 1: Via Netlify CLI**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=.
```

**Method 2: Via Netlify Web Dashboard (Drag & Drop)**
1. Go to [https://app.netlify.com](https://app.netlify.com) and log in.
2. Navigate to **"Sites"** ➔ **"Add new site"** ➔ **"Import an existing project"** (from GitHub) or simply drag and drop the `stayease-hotel-dashboard` folder directly into the Netlify drop zone.
3. Click **"Deploy Site"**.
4. Your site will be live at `https://your-custom-name.netlify.app`.

---

### Option C: Deploy on GitHub Pages 📄

1. In your GitHub repository, click on **"Settings"**.
2. In the left navigation, click on **"Pages"**.
3. Under **"Build and deployment"**:
   - **Source**: Select `Deploy from a branch`.
   - **Branch**: Select `main` / `root`.
4. Click **"Save"**.
5. After 1–2 minutes, your web app will be live at:
   `https://YOUR_USERNAME.github.io/stayease-hotel-dashboard/`

---

## 3. Deployment Verification Checklist

Once deployed, verify the following live:
- [ ] Dashboard KPI cards load with 18 total rooms and live occupancy stats.
- [ ] Weekly occupancy & revenue chart renders cleanly on mobile and desktop.
- [ ] "+ New Booking" modal allows creating reservations with real-time tax calculation.
- [ ] AI Operations Copilot answers questions regarding room availability and VIP guests.
- [ ] AI Document OCR Analyzer parses sample passports and auto-fills reservation fields.
- [ ] Dark Mode and Light Mode toggle seamlessly.
- [ ] Automated in-browser test runner shows 31 / 31 tests passing.
