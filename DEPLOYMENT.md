# Deployment Guide

Your personality quiz can be deployed using several free hosting services. Here are the easiest options:

## Option 1: GitHub Pages (Recommended - Easiest)

### Steps:
1. Create a new repository on GitHub (if you haven't already)
2. Push your code to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```
3. Go to your repository on GitHub
4. Click **Settings** → **Pages**
5. Under "Source", select **main** branch and **/ (root)** folder
6. Click **Save**
7. Your quiz will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

## Option 2: Vercel (Fast & Easy)

### Steps:
1. Install Vercel CLI (if not already installed):
   ```bash
   npm install -g vercel
   ```
2. Login to Vercel:
   ```bash
   vercel login
   ```
3. Deploy:
   ```bash
   vercel --prod
   ```
4. Follow the prompts to complete deployment
5. Your quiz will be live at a URL like: `https://your-project-name.vercel.app`

### Or use Vercel Web Interface:
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Deploy (Vercel will auto-detect settings from `vercel.json`)

## Option 3: Netlify (Drag & Drop)

### Steps:
1. Go to [netlify.com](https://netlify.com)
2. Sign up/login
3. Drag and drop your project folder onto Netlify
4. Your quiz will be live immediately!

### Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

## Option 4: Surge.sh (Simple CLI)

### Steps:
```bash
npm install -g surge
surge
```
Follow the prompts to deploy.

---

## Quick Deploy Commands

### GitHub Pages (after pushing to GitHub):
- Just enable Pages in repository settings (no command needed)

### Vercel:
```bash
npx vercel --prod
```

### Netlify:
```bash
npx netlify-cli deploy --prod
```

### Surge:
```bash
npx surge --project . --domain your-quiz-name.surge.sh
```

---

## Notes

- All these services offer free hosting for static sites
- Your `vercel.json` file is already configured for Vercel
- The quiz is a static site, so it works with any static hosting service
- No backend or database is needed

