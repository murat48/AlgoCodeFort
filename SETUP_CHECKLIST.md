# ✅ Setup Checklist

Follow this checklist to get AlgoCodeFort running:

## 📋 Pre-Setup

- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Code editor ready (VS Code recommended)
- [ ] Terminal/command prompt open

## 🔑 Step 1: Get Claude API Key

- [ ] Visit https://console.anthropic.com/
- [ ] Sign up or log in
- [ ] Navigate to "API Keys"
- [ ] Click "Create Key"
- [ ] Copy the key (starts with `sk-ant-`)
- [ ] Save it securely (you'll need it in Step 3)

## 📦 Step 2: Install Dependencies

### Backend
- [ ] Open terminal
- [ ] `cd backend`
- [ ] `npm install`
- [ ] Wait for installation to complete
- [ ] Check for errors

### Frontend
- [ ] Open new terminal (or go back)
- [ ] `cd frontend`
- [ ] `npm install`
- [ ] Wait for installation to complete
- [ ] Check for errors

## 🔧 Step 3: Configure Environment

### Backend Environment
- [ ] Create file: `backend/.env`
- [ ] Add the following content:
```env
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
```
- [ ] Replace `sk-ant-your-actual-key-here` with your real API key
- [ ] Save the file

### Frontend Environment (Optional)
- [ ] Create file: `frontend/.env`
- [ ] Add the following content:
```env
VITE_API_URL=http://localhost:3001
```
- [ ] Save the file

## 🚀 Step 4: Start the Servers

### Terminal 1 - Backend
- [ ] `cd backend`
- [ ] `npm run dev`
- [ ] Wait for "Ready to scan smart contracts! 🎯"
- [ ] Verify "🤖 Claude AI: ✅ Enabled" appears
- [ ] Leave this terminal running

### Terminal 2 - Frontend
- [ ] Open NEW terminal
- [ ] `cd frontend`
- [ ] `npm run dev`
- [ ] Wait for "Local: http://localhost:5173/"
- [ ] Leave this terminal running

## 🧪 Step 5: Test the Application

### Open Browser
- [ ] Open http://localhost:5173
- [ ] You should see "AlgoCodeFort" header
- [ ] Editor should be visible on the left
- [ ] "Security Report" section on the right

### Load Sample Contract
- [ ] Click "Load Sample" button (top right of editor)
- [ ] Sample TEAL code should appear in editor
- [ ] Verify code has loaded

### Run First Scan
- [ ] Ensure "🤖 Claude AI Analysis" is checked
- [ ] Click "Scan Contract" button
- [ ] Wait 5-15 seconds
- [ ] Security report should appear on the right

### Verify Results
- [ ] Security score is displayed (should be ~30-40)
- [ ] Multiple vulnerabilities are shown
- [ ] Each vulnerability has severity badge
- [ ] "AI Analysis" sections are visible
- [ ] "Attack Scenario" sections are visible
- [ ] "View Fix" sections are expandable

## ✨ Step 6: Verify Everything Works

- [ ] Try pasting your own TEAL code
- [ ] Toggle "Claude AI Analysis" off and scan again (faster)
- [ ] Click "Clear" and start over
- [ ] Check both terminals for errors
- [ ] Open browser console (F12) - should be no errors

## 🐛 Troubleshooting

If something doesn't work, check:

### Backend Issues
- [ ] Port 3001 is not already in use
- [ ] `ANTHROPIC_API_KEY` is set correctly in `.env`
- [ ] Backend terminal shows no errors
- [ ] `npm install` completed successfully

### Frontend Issues
- [ ] Port 5173 is not already in use
- [ ] Frontend terminal shows no errors
- [ ] Browser console shows no errors
- [ ] Backend is running before starting frontend

### API Issues
- [ ] Backend URL is correct in frontend `.env`
- [ ] CORS origin matches frontend URL
- [ ] API key is valid (check Anthropic console)
- [ ] Internet connection is stable

### Common Fixes
- [ ] Delete `node_modules` folders and run `npm install` again
- [ ] Clear browser cache
- [ ] Restart both servers
- [ ] Check firewall settings
- [ ] Update Node.js to latest LTS version

## 📚 Resources

- [ ] Read [README.md](./README.md) for full documentation
- [ ] Check [QUICK_START.md](./QUICK_START.md) for detailed setup
- [ ] Review [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) for overview
- [ ] Test with [SAMPLE_VULNERABLE_CONTRACT.teal](./SAMPLE_VULNERABLE_CONTRACT.teal)

## 🎉 Success!

If all checkboxes are complete and the app is running:

✅ **You're ready to scan TEAL contracts!**

Next steps:
- Paste your own TEAL smart contract code
- Run security scans on real contracts
- Review vulnerability patterns
- Customize the detectors
- Share with the Algorand community

---

**Need help?** Check the troubleshooting section in QUICK_START.md or open an issue on GitHub.

