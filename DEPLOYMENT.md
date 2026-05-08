# 🚀 Deployment Guide

This guide covers deploying your AI Coach platform to production.

## Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] No console errors or warnings
- [ ] Environment variables configured
- [ ] Build succeeds without errors
- [ ] No sensitive data in code
- [ ] `.env` variables not committed to Git
- [ ] Dist folder is in `.gitignore`

## Build for Production

```bash
# 1. Create production build
npm run build

# 2. Preview production build locally
npm run preview
```

## Deployment Options

### 🥇 **Option 1: Vercel (Recommended - One-Click Deploy)**

Vercel is the easiest and fastest way to deploy Vite apps.

**Steps:**

1. **Sign up/Login to Vercel**
   - Go to https://vercel.com
   - Sign in with GitHub

2. **Connect Repository**
   - Click "Import Project"
   - Select your GitHub repository (ibrahimjlidi/AiCoach)

3. **Configure**
   - Framework: Vite
   - Root Directory: ./ (default)
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `dist` (auto-detected)

4. **Environment Variables**
   - Add from `.env.example`:
     - `VITE_API_BASE_URL`
     - `VITE_AUTH_DOMAIN`
     - `VITE_API_KEY` (if needed)

5. **Deploy**
   - Click "Deploy"
   - Automatic deploys on every push to main branch

**Features:**
- ✅ Free tier available
- ✅ Automatic HTTPS
- ✅ Serverless functions
- ✅ Analytics & monitoring
- ✅ Preview deployments for PRs
- ✅ Auto-scaling

**Useful Links:**
- Dashboard: https://vercel.com/dashboard
- Docs: https://vercel.com/docs

---

### 🥈 **Option 2: Netlify**

**Steps:**

1. **Sign up/Login to Netlify**
   - Go to https://app.netlify.com
   - Sign in with GitHub

2. **New Site from Git**
   - Click "Add new site" → "Import an existing project"
   - Select GitHub and repository

3. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Base directory: (leave empty)

4. **Environment Variables**
   - Go to Site settings → Build & deploy → Environment
   - Add variables from `.env.example`

5. **Deploy**
   - Click "Deploy"

**Features:**
- ✅ Free tier included
- ✅ Automatic deployments
- ✅ Netlify Functions for backend
- ✅ Form handling
- ✅ Split testing

**Useful Links:**
- Dashboard: https://app.netlify.com
- Docs: https://docs.netlify.com

---

### 🥉 **Option 3: GitHub Pages**

**Steps:**

1. **Update vite.config.ts**
   ```ts
   export default defineConfig({
     base: '/AiCoach/',
     // ... other config
   })
   ```

2. **Create GitHub Actions Workflow**
   - Create `.github/workflows/deploy.yml`:

   ```yaml
   name: Deploy to GitHub Pages
   on:
     push:
       branches: [ main ]
   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: '18'
         - run: npm install
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

3. **Enable GitHub Pages**
   - Go to Settings → Pages
   - Source: Deploy from a branch
   - Branch: gh-pages

**Features:**
- ✅ 100% free
- ✅ Integrated with GitHub
- ✅ No payment info needed
- ❌ Limited to static sites

**URL:** https://ibrahimjlidi.github.io/AiCoach/

---

### 🏢 **Option 4: AWS Amplify**

**Steps:**

1. **Login to AWS Amplify**
   - Go to https://console.aws.amazon.com/amplify

2. **Host Web App**
   - Click "Host web app"
   - Connect repository (GitHub)
   - Select AiCoach repo

3. **Configure**
   - Build settings auto-detected
   - Verify: `dist` as output directory

4. **Deploy**
   - Click "Save and deploy"

**Features:**
- ✅ AWS integration
- ✅ Free tier (12 months)
- ✅ Custom domain
- ✅ CI/CD pipeline

---

### 🐳 **Option 5: Docker + Cloud Run**

**Dockerfile:**
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

**Deploy to Google Cloud Run:**
```bash
gcloud run deploy aicoach \
  --source . \
  --platform managed \
  --region us-central1
```

**Deploy to Docker Hub:**
```bash
docker build -t ibrahimjlidi/aicoach .
docker push ibrahimjlidi/aicoach
```

---

## Post-Deployment

### ✅ Verify Deployment

1. **Test Live URL**
   - Check all pages load correctly
   - Test navigation
   - Test forms

2. **Performance Check**
   - Google PageSpeed Insights
   - WebPageTest
   - Lighthouse (Chrome DevTools)

3. **Security Check**
   - Check for HTTPS
   - No console errors
   - No exposed API keys

### 📊 Monitoring

**Google Analytics:**
```bash
npm install analytics
```

**Sentry (Error Tracking):**
```bash
npm install @sentry/react
```

### 🔄 CI/CD Pipeline

Automatic deployment on push:

```yaml
# .github/workflows/ci-cd.yml
name: CI/CD Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm run preview
```

---

## Environment Variables for Production

Set these in your hosting platform:

```
VITE_API_BASE_URL=https://api.yoursite.com
VITE_AUTH_DOMAIN=yourauth.com
VITE_ENVIRONMENT=production
VITE_ENABLE_ANALYTICS=true
```

---

## Performance Optimization

### Already Configured:
✅ Code splitting (React, Charts, Icons vendors)
✅ Console log removal in production
✅ Terser minification
✅ No sourcemaps (smaller bundle)

### Additional Optimizations:

1. **Image Optimization**
   ```bash
   npm install vite-plugin-compress-image
   ```

2. **Bundle Analysis**
   ```bash
   npm install -D vite-plugin-visualizer
   ```

3. **HTTP/2 Push**
   - Enable on hosting platform

4. **CDN**
   - Use Vercel/Netlify CDN (automatic)
   - Or add Cloudflare

---

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### 404 on Refresh
- Configure server to redirect to `index.html`
- Vercel/Netlify do this automatically

### Slow Performance
- Check bundle size: `npm run preview`
- Enable gzip compression
- Add caching headers

### API Errors
- Check `VITE_API_BASE_URL` is correct
- Verify CORS settings on backend
- Check network tab in DevTools

---

## Rollback

If deployment breaks:

```bash
# Vercel - automatic rollback available in dashboard
# Netlify - automatic rollback available in deploy history
# GitHub - revert commit and push
git revert <commit-hash>
git push origin main
```

---

## Quick Deploy Commands

```bash
# Vercel CLI
npm install -g vercel
vercel --prod

# Netlify CLI
npm install -g netlify-cli
netlify deploy --prod

# Preview before deploy
npm run preview
```

---

## Cost Estimates (Per Month)

| Platform | Cost | Features |
|----------|------|----------|
| Vercel | Free → $20 | Recommended for React |
| Netlify | Free → $19 | Good alternative |
| GitHub Pages | Free | Static only |
| AWS Amplify | Free (12mo) → $1-5 | AWS integration |
| Docker | $5-25 | Full control |

---

## Recommended Setup

**For this project:**

1. **Development**: Local `npm run dev`
2. **Staging**: GitHub branch preview
3. **Production**: Vercel (automatic on main branch)
4. **Database**: Firebase (serverless)
5. **Analytics**: Vercel Analytics (included)

---

## 🎉 You're Ready to Deploy!

Choose your platform above and follow the steps. Vercel is recommended for the smoothest experience.

Questions? Check the platform-specific documentation or reach out!
