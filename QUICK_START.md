# 🚀 Quick Start Guide

Follow these steps to get AlgoCodeFort running in 5 minutes!

## Step 1: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd ../frontend
npm install
```

## Step 2: Configure Environment

### Get Claude API Key
1. Visit https://console.anthropic.com/
2. Sign up or log in
3. Go to API Keys section
4. Create a new API key
5. Copy the key

### Configure Backend
Create `backend/.env`:
```env
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
ANTHROPIC_API_KEY=sk-ant-your-api-key-here
```

**⚠️ Replace `sk-ant-your-api-key-here` with your actual key!**

### Configure Frontend (Optional)
Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:3001
```

## Step 3: Start the Servers

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

You should see:
```
🛡️  AlgoCodeFort Backend Server
================================
🚀 Server running on port 3001
🌐 CORS enabled for: http://localhost:5173
🤖 Claude AI: ✅ Enabled
📝 Environment: development
================================

Ready to scan smart contracts! 🎯
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## Step 4: Test It!

1. Open http://localhost:5173 in your browser
2. Click **"Load Sample"** to load a vulnerable contract
3. Make sure **"Claude AI Analysis"** is checked
4. Click **"Scan Contract"**
5. Wait 5-10 seconds for AI analysis
6. Review the security report!

## Expected Results

The sample contract should show:
- Security Score: ~30-40/100
- 3-4 vulnerabilities detected
- Detailed AI explanations for each
- Specific fix recommendations

## Troubleshooting

### ❌ Backend won't start
- Check if port 3001 is already in use
- Verify Node.js version: `node --version` (need 18+)
- Delete `node_modules` and run `npm install` again

### ❌ "Cannot connect to backend"
- Make sure backend is running (`npm run dev` in backend folder)
- Check backend terminal for errors
- Verify `VITE_API_URL` in frontend/.env matches backend port

### ❌ "Claude AI: ❌ Disabled"
- Your `ANTHROPIC_API_KEY` is not set correctly
- Check backend/.env file
- Make sure the key starts with `sk-ant-`
- Verify the key is valid at https://console.anthropic.com/

### ❌ TypeScript errors
```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

### ❌ Monaco Editor not loading
- Check browser console for errors
- Try clearing browser cache
- Make sure you have a stable internet connection

## Common Issues

### Issue: "Module not found"
**Solution:** Run `npm install` in both backend and frontend folders

### Issue: CORS errors
**Solution:** Make sure `CORS_ORIGIN` in backend/.env matches your frontend URL

### Issue: API timeout
**Solution:** Claude API can take 5-30 seconds. Be patient or disable AI temporarily

### Issue: Port already in use
**Solution:** 
```bash
# Change port in backend/.env
PORT=3002

# Update frontend/.env
VITE_API_URL=http://localhost:3002
```

## Next Steps

- ✅ Paste your own TEAL code
- ✅ Try disabling AI to see faster results
- ✅ Review the vulnerability patterns in README.md
- ✅ Customize the UI styling
- ✅ Add more vulnerability detectors

## Need Help?

- 📖 Read the main [README.md](./README.md)
- 🐛 Check backend terminal for error logs
- 🌐 Check browser console (F12) for frontend errors
- 💬 Open an issue on GitHub

---

**Happy scanning! 🛡️**

