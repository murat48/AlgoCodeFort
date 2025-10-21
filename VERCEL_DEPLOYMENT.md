# 🚀 Vercel Deployment Guide for AlgoCodeFort

## 📋 Overview

This guide will help you deploy both the frontend and backend of AlgoCodeFort to Vercel.

---

## 🎯 Deployment Strategy

We'll deploy **TWO separate projects** on Vercel:

1. **Backend API** - Node.js serverless functions
2. **Frontend** - React + Vite static site

---

## 📦 Part 1: Deploy Backend (API)

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Install Vercel CLI (if not installed)

```bash
npm install -g vercel
```

### Step 3: Login to Vercel

```bash
vercel login
```

### Step 4: Deploy Backend

```bash
vercel
```

**During the setup:**
- Project name: `algocodefort-backend` (or your choice)
- Directory: `./` (current directory)
- Framework: `Other`

### Step 5: Add Environment Variables

In Vercel Dashboard (or via CLI):

```bash
vercel env add ANTHROPIC_API_KEY
# Enter your Claude API key when prompted

vercel env add CORS_ORIGIN
# Enter your frontend URL: https://your-frontend.vercel.app

vercel env add NODE_ENV
# Enter: production
```

Or via Vercel Dashboard:
- Go to Project Settings > Environment Variables
- Add:
  - `ANTHROPIC_API_KEY` = `sk-ant-api03-...`
  - `CORS_ORIGIN` = `https://your-frontend.vercel.app`
  - `NODE_ENV` = `production`

### Step 6: Deploy to Production

```bash
vercel --prod
```

**Note the URL:** Something like `https://algocodefort-backend.vercel.app`

---

## 🎨 Part 2: Deploy Frontend

### Step 1: Update Frontend API URL

Edit `frontend/.env.production`:

```bash
cd ../frontend
cat > .env.production << EOF
VITE_API_URL=https://algocodefort-backend.vercel.app
EOF
```

Or create `.env.production` manually with your backend URL.

### Step 2: Update Vite Config (Optional)

Ensure `frontend/vite.config.ts` is Vercel-ready:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  define: {
    'global': 'globalThis',
    'process.env': {}
  },
  resolve: {
    alias: {
      'buffer': 'buffer/'
    }
  },
  optimizeDeps: {
    esbuildOptions: {
      define: {
        global: 'globalThis'
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})
```

### Step 3: Deploy Frontend

```bash
vercel
```

**During the setup:**
- Project name: `algocodefort` (or your choice)
- Framework: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`

### Step 4: Add Environment Variables

```bash
vercel env add VITE_API_URL
# Enter: https://algocodefort-backend.vercel.app
```

Or via Vercel Dashboard:
- Go to Project Settings > Environment Variables
- Add:
  - `VITE_API_URL` = `https://algocodefort-backend.vercel.app`

### Step 5: Deploy to Production

```bash
vercel --prod
```

**Your frontend URL:** Something like `https://algocodefort.vercel.app`

---

## 🔄 Update CORS in Backend

After deploying frontend, update backend CORS:

1. Go to Backend Project on Vercel Dashboard
2. Settings > Environment Variables
3. Update `CORS_ORIGIN` to your frontend URL:
   - `https://algocodefort.vercel.app`
4. Redeploy backend:

```bash
cd backend
vercel --prod
```

---

## ✅ Verify Deployment

### Test Backend:

```bash
curl https://algocodefort-backend.vercel.app/api/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2025-10-21T..."
}
```

### Test Frontend:

Open browser:
```
https://algocodefort.vercel.app
```

- Connect Pera Wallet
- Navigate to Scanner
- Test a TEAL contract scan
- Check AI Chat assistant

---

## 🎨 Custom Domain (Optional)

### Frontend Domain:

1. Go to Vercel Dashboard > Your Frontend Project
2. Settings > Domains
3. Add domain (e.g., `algocodefort.com`)
4. Follow DNS configuration instructions

### Backend Domain:

1. Go to Vercel Dashboard > Your Backend Project
2. Settings > Domains
3. Add domain (e.g., `api.algocodefort.com`)
4. Update frontend `VITE_API_URL` to new domain
5. Update backend `CORS_ORIGIN` to new frontend domain

---

## 🔧 Troubleshooting

### Issue: "Module not found"

**Solution:** Ensure all dependencies are in `package.json`:

```bash
cd backend
npm install
cd ../frontend
npm install
```

### Issue: "ANTHROPIC_API_KEY not configured"

**Solution:** Add environment variable in Vercel Dashboard:
- Project Settings > Environment Variables
- Add `ANTHROPIC_API_KEY`

### Issue: CORS errors

**Solution:** Ensure backend `CORS_ORIGIN` matches frontend URL exactly:
- No trailing slash
- Use https://
- Update and redeploy backend

### Issue: Build fails

**Solution:** Test build locally first:

```bash
cd frontend
npm run build

cd ../backend
npm run build
```

### Issue: 500 Server Error

**Solution:** Check Vercel Logs:
- Dashboard > Your Project > Deployments
- Click latest deployment
- View Function Logs

---

## 📊 Deployment Checklist

### Backend ✅
- [ ] Deployed to Vercel
- [ ] `ANTHROPIC_API_KEY` set
- [ ] `CORS_ORIGIN` set to frontend URL
- [ ] `NODE_ENV` set to production
- [ ] Health endpoint working
- [ ] Scan endpoint working
- [ ] Chat endpoint working

### Frontend ✅
- [ ] Deployed to Vercel
- [ ] `VITE_API_URL` set to backend URL
- [ ] Build successful
- [ ] Home page loads
- [ ] Wallet connection works
- [ ] Scanner page accessible
- [ ] AI Chat button visible (after wallet connect)
- [ ] Scan functionality works

---

## 🚀 Quick Deploy Commands

**Backend:**
```bash
cd backend
vercel env add ANTHROPIC_API_KEY
vercel env add CORS_ORIGIN
vercel --prod
```

**Frontend:**
```bash
cd frontend
vercel env add VITE_API_URL
vercel --prod
```

---

## 📝 Environment Variables Summary

### Backend (.env)
```env
ANTHROPIC_API_KEY=sk-ant-api03-xxx
CORS_ORIGIN=https://algocodefort.vercel.app
NODE_ENV=production
PORT=3001
```

### Frontend (.env.production)
```env
VITE_API_URL=https://algocodefort-backend.vercel.app
```

---

## 🔄 Continuous Deployment

### Option 1: Push to GitHub

1. Create GitHub repository
2. Push code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/AlgoCodeFort.git
   git push -u origin main
   ```

3. Connect to Vercel:
   - Vercel Dashboard > New Project
   - Import from GitHub
   - Select repository
   - Configure as above
   - Auto-deploy on push

### Option 2: Manual Deploy

```bash
# Backend
cd backend
vercel --prod

# Frontend
cd ../frontend
vercel --prod
```

---

## 💡 Tips

1. **Keep API keys secure** - Never commit `.env` files
2. **Use Vercel Secrets** for sensitive data
3. **Monitor usage** - Check Vercel and Anthropic dashboards
4. **Set up alerts** - Configure Vercel error notifications
5. **Test before production** - Use `vercel` (preview) before `vercel --prod`

---

## 📞 Support

- Vercel Docs: https://vercel.com/docs
- Vercel Discord: https://vercel.com/discord
- GitHub Issues: Open an issue in your repo

---

## 🎉 Success!

Your AlgoCodeFort is now live on Vercel! 🚀

**Frontend:** https://algocodefort.vercel.app  
**Backend:** https://algocodefort-backend.vercel.app

Share your deployed app with the community! 🎊
