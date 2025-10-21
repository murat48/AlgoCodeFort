# 🚀 Deployment Guide

Complete guide for deploying AlgoCodeFort to production.

## ✅ Pre-Deployment Checklist

- [x] All dependencies installed
- [x] TypeScript compiles without errors  
- [x] All components working
- [x] Environment variables configured
- [x] Git repository initialized

## 📦 Build for Production

### Backend Build

```bash
cd backend
npm run build
```

This creates a `dist/` folder with compiled JavaScript.

### Frontend Build

```bash
cd frontend
npm run build
```

This creates a `dist/` folder with optimized static files.

## 🌐 Deployment Options

### Option 1: Vercel (Frontend) + Railway (Backend)

#### Frontend on Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/AlgoCodeFort.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Set Root Directory: `frontend`
   - Set Build Command: `npm run build`
   - Set Output Directory: `dist`
   - Add Environment Variable:
     ```
     VITE_API_URL=https://your-backend-url.railway.app
     ```

#### Backend on Railway

1. **Deploy to Railway**
   - Go to [railway.app](https://railway.app)
   - New Project → Deploy from GitHub
   - Select your repository
   - Set Root Directory: `backend`
   - Add Environment Variables:
     ```
     PORT=3001
     NODE_ENV=production
     CORS_ORIGIN=https://your-frontend.vercel.app
     ANTHROPIC_API_KEY=your_actual_key
     ```

2. **Get Railway URL**
   - Copy your Railway app URL
   - Update Vercel's `VITE_API_URL` to match

### Option 2: Render (Full Stack)

#### Backend on Render

1. Create new **Web Service**
   - Build Command: `cd backend && npm install && npm run build`
   - Start Command: `cd backend && npm start`
   - Add Environment Variables (same as above)

#### Frontend on Render

1. Create new **Static Site**
   - Build Command: `cd frontend && npm install && npm run build`
   - Publish Directory: `frontend/dist`
   - Add Environment Variable: `VITE_API_URL`

### Option 3: DigitalOcean App Platform

1. **Create App**
   - Connect GitHub repository
   - Add 2 components: Backend (Web Service) + Frontend (Static Site)

2. **Configure Backend Component**
   ```yaml
   name: algocodefort-backend
   source_dir: /backend
   build_command: npm install && npm run build
   run_command: npm start
   ```

3. **Configure Frontend Component**
   ```yaml
   name: algocodefort-frontend
   source_dir: /frontend
   build_command: npm install && npm run build
   output_dir: dist
   ```

### Option 4: Docker (Self-Hosted)

#### Backend Dockerfile

Create `backend/Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3001
CMD ["npm", "start"]
```

#### Frontend Dockerfile

Create `frontend/Dockerfile`:
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `frontend/nginx.conf`:
```nginx
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

#### Docker Compose

Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "3001:3001"
    environment:
      - PORT=3001
      - NODE_ENV=production
      - CORS_ORIGIN=http://localhost
      - ANTHROPIC_API_KEY=${ANTHROPIC_API_KEY}
    restart: unless-stopped

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: unless-stopped
```

Deploy:
```bash
docker-compose up -d
```

## 🔐 Security Checklist

- [ ] API key stored securely (not in code)
- [ ] CORS configured with specific origins (not *)
- [ ] Environment variables set correctly
- [ ] HTTPS enabled (use Let's Encrypt)
- [ ] Rate limiting implemented
- [ ] Input validation enabled
- [ ] Error messages don't leak sensitive info

## 📊 Performance Optimization

### Backend
- Use production mode (`NODE_ENV=production`)
- Enable gzip compression
- Add request rate limiting
- Cache static responses
- Use CDN for API if needed

### Frontend
- Vite automatically optimizes in production
- Images are lazy-loaded
- Code splitting enabled
- Minification enabled
- Tree shaking enabled

## 🔍 Monitoring

### Recommended Tools
- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **Datadog** - APM and logging
- **Uptime Robot** - Uptime monitoring

### Health Checks
Both services should respond to health checks:
- Backend: `GET /api/health`
- Frontend: `GET /` (should return 200)

## 💰 Cost Estimates

### Free Tier Options
- **Vercel**: Free for personal projects
- **Railway**: $5/month credit free
- **Render**: Free tier available
- **Netlify**: Free for static sites

### Estimated Monthly Costs
- **Hosting**: $0-20/month
- **Claude API**: ~$5-50/month (depending on usage)
- **Domain**: ~$12/year
- **Total**: ~$10-70/month

## 🚦 Go Live Steps

1. **Test locally** ✅
   ```bash
   cd backend && npm run dev
   cd frontend && npm run dev
   ```

2. **Build for production** ✅
   ```bash
   cd backend && npm run build
   cd frontend && npm run build
   ```

3. **Deploy backend** 🚀
   - Choose hosting provider
   - Set environment variables
   - Deploy
   - Test API endpoints

4. **Deploy frontend** 🚀
   - Update `VITE_API_URL` to production backend
   - Deploy
   - Test UI

5. **Verify** ✅
   - Load sample contract
   - Run scan
   - Check AI analysis works
   - Test error handling

6. **Monitor** 📊
   - Set up error tracking
   - Configure uptime monitoring
   - Watch logs for issues

## 🎯 Post-Deployment

- [ ] Add custom domain
- [ ] Set up SSL/TLS
- [ ] Configure CDN
- [ ] Add analytics (Google Analytics, Plausible)
- [ ] Create user documentation
- [ ] Set up backup strategy
- [ ] Plan scaling strategy

## 📝 Environment Variables Reference

### Backend Production
```env
PORT=3001
NODE_ENV=production
CORS_ORIGIN=https://yourdomain.com
ANTHROPIC_API_KEY=sk-ant-xxx
```

### Frontend Production
```env
VITE_API_URL=https://api.yourdomain.com
```

## 🆘 Troubleshooting

### Build Fails
```bash
# Clear caches
rm -rf node_modules dist
npm install
npm run build
```

### CORS Errors
- Check `CORS_ORIGIN` matches your frontend URL exactly
- Include protocol (https://)
- No trailing slash

### API Errors
- Verify `ANTHROPIC_API_KEY` is set correctly
- Check API rate limits
- Review logs for specific errors

### Frontend Can't Reach Backend
- Verify `VITE_API_URL` is correct
- Check backend is running
- Test backend health endpoint directly

## 📚 Additional Resources

- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Express Production Best Practices](https://expressjs.com/en/advanced/best-practice-performance.html)
- [Anthropic Rate Limits](https://docs.anthropic.com/claude/reference/rate-limits)

---

**Ready to deploy! 🚀**

Questions? Check the main [README.md](./README.md) or open an issue.

