# 🛡️ AlgoCodeFort

**AI-Powered Algorand Smart Contract Security Scanner**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.2-61dafb.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-green.svg)](https://nodejs.org/)

AlgoCodeFort is a comprehensive security analysis platform for Algorand TEAL smart contracts. It combines static analysis with AI-powered insights from Claude to detect vulnerabilities, provide detailed explanations, and suggest fixes.

![AlgoCodeFort Screenshot](https://via.placeholder.com/800x400?text=AlgoCodeFort+Dashboard)

---

## 🌟 Key Features

### 🔍 **5 Critical Vulnerability Detectors**
- **ALS-001: Unchecked External Calls** - Detects unverified inner transactions
- **ALS-002: Integer Overflow** - Identifies unsafe arithmetic operations
- **ALS-003: Missing Access Control** - Finds unprotected admin functions
- **ALS-004: Reentrancy Risk** - Detects potential reentrancy vulnerabilities
- **ALS-005: Uninitialized State** - Identifies uninitialized global state

### 🤖 **AI-Powered Analysis**
- Claude Sonnet 4 integration for deep security insights
- Detailed vulnerability explanations
- Attack scenario demonstrations
- Fix recommendations with code examples
- Impact assessment and severity rating

### 🔐 **Pera Wallet Integration**
- Seamless Algorand wallet connection
- Top-right corner wallet button
- Protected routes (Scanner requires wallet connection)
- Auto-reconnect on page reload
- Support for mobile and web wallets

### 💬 **Global AI Chat Assistant**
- Bottom-right floating chat button (only visible when wallet connected)
- Ask questions about Algorand and TEAL
- Get help with smart contract security
- Context-aware conversations
- Powered by Claude AI

### 📊 **Comprehensive Reports**
- Security score calculation (0-100)
- Vulnerability categorization by severity
- Line-by-line issue highlighting
- Detailed recommendations
- Exportable results

### 🎨 **Modern UI/UX**
- Monaco Editor for code editing
- Syntax highlighting for TEAL
- Real-time scanning
- Responsive design
- Beautiful gradients and animations

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 20+ and npm
- **Anthropic API Key** (for Claude AI features)
- **Pera Wallet** (browser extension or mobile app)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/AlgoCodeFort.git
   cd AlgoCodeFort
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   
   # Create .env file
   cp .env.example .env
   # Edit .env and add your ANTHROPIC_API_KEY
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Start Development Servers**

   Terminal 1 - Backend:
   ```bash
   cd backend
   npm run dev
   ```

   Terminal 2 - Frontend:
   ```bash
   cd frontend
   npm run dev
   ```

5. **Open the App**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:3001

---

## 📖 Usage Guide

### 1. **Connect Your Wallet**
   - Click the **"Connect Wallet"** button in the top-right corner
   - Select your Pera Wallet account
   - Approve the connection

### 2. **Navigate to Scanner**
   - After connecting, click **"Go to Scanner"**
   - Or use the navigation menu

### 3. **Scan a Smart Contract**
   - Paste your TEAL code into the Monaco editor
   - Or upload a `.teal` file
   - Click **"Scan Contract"**
   - Enable **"AI Analysis"** for detailed insights

### 4. **Review Results**
   - View security score
   - Explore vulnerabilities by severity
   - Read AI-generated explanations
   - Review fix recommendations
   - See attack scenarios

### 5. **Use AI Chat Assistant**
   - Click the floating **AI button** in the bottom-right
   - Ask questions about Algorand, TEAL, or security
   - Get instant AI-powered answers
   - Continue the conversation with context

---

## 🏗️ Architecture

### Backend (Node.js + Express + TypeScript)

```
backend/
├── src/
│   ├── server.ts                   # Express server setup
│   ├── parsers/
│   │   └── tealParser.ts          # TEAL AST parser
│   ├── detectors/
│   │   └── vulnerabilityDetector.ts  # Security pattern matching
│   ├── services/
│   │   └── claudeAnalyzer.ts      # Claude API integration
│   └── routes/
│       ├── scan.ts                # POST /api/scan
│       └── chat.ts                # POST /api/chat
├── package.json
├── tsconfig.json
└── .env                           # API keys (not in git)
```

**Key Technologies:**
- Express.js for REST API
- TypeScript for type safety
- Anthropic SDK for Claude AI
- CORS for cross-origin requests

### Frontend (React + TypeScript + Vite + Tailwind)

```
frontend/
├── src/
│   ├── main.tsx                   # Entry point
│   ├── App.tsx                    # Root component + routing
│   ├── components/
│   │   ├── Header.tsx             # Wallet connection UI
│   │   ├── LandingPage.tsx        # Home page
│   │   ├── Scanner.tsx            # Code editor + scan UI
│   │   ├── ReportView.tsx         # Results display
│   │   └── AIChat.tsx             # Floating chat assistant
│   ├── contexts/
│   │   └── WalletContext.tsx      # Pera Wallet state
│   ├── services/
│   │   └── api.ts                 # Backend API client
│   └── index.css                  # Tailwind styles
├── package.json
├── vite.config.ts
└── tailwind.config.js
```

**Key Technologies:**
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- Monaco Editor for code editing
- Pera Wallet Connect
- Framer Motion for animations
- React Router for navigation
- Lucide React for icons

---

## 🔧 Configuration

### Backend Environment Variables

Create a `.env` file in the `backend/` directory:

```env
# Server
PORT=3001
NODE_ENV=development

# Claude AI
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# CORS
CORS_ORIGIN=http://localhost:5173
```

### Frontend Environment Variables

Create a `.env` file in the `frontend/` directory (optional):

```env
VITE_API_URL=http://localhost:3001
```

---

## 🧪 Testing

### Test with Sample Contract

We provide a sample vulnerable contract for testing:

```bash
# View the sample
cat SAMPLE_VULNERABLE_CONTRACT.teal

# Copy and paste into the scanner
# The contract contains all 5 vulnerability types
```

### Expected Results

The sample contract should detect:
- ✅ 1 Unchecked External Call (ALS-001)
- ✅ 1 Integer Overflow (ALS-002)
- ✅ 1 Missing Access Control (ALS-003)
- ✅ 1 Reentrancy Risk (ALS-004)
- ✅ 1 Uninitialized State (ALS-005)

---

## 📚 API Documentation

### POST /api/scan

Scan a TEAL smart contract for vulnerabilities.

**Request:**
```json
{
  "code": "string (TEAL code)",
  "useAI": "boolean (optional, default: true)"
}
```

**Response:**
```json
{
  "securityScore": 75,
  "vulnerabilities": [
    {
      "id": "ALS-001",
      "name": "Unchecked External Call",
      "severity": "high",
      "line": 42,
      "description": "...",
      "recommendation": "...",
      "confidence": 0.85,
      "explanation": "AI-generated explanation",
      "attackScenario": "AI-generated scenario",
      "fixCode": "AI-generated fix",
      "impact": "AI-generated impact"
    }
  ],
  "totalIssues": 3,
  "timestamp": "2025-10-21T12:00:00Z"
}
```

### POST /api/chat

Chat with the AI assistant about Algorand and TEAL.

**Request:**
```json
{
  "message": "string",
  "history": [
    {
      "role": "user|assistant",
      "content": "string"
    }
  ]
}
```

**Response:**
```json
{
  "response": "AI-generated response",
  "timestamp": "2025-10-21T12:00:00Z"
}
```

---

## 🎨 UI Components

### Header
- Pera Wallet connection button (top-right)
- Connected wallet address display
- Navigation menu
- Dropdown for wallet disconnect

### Landing Page
- Hero section with project description
- Feature highlights
- Wallet connection prompt
- Call-to-action button

### Scanner
- Monaco code editor with TEAL syntax
- Scan button with loading state
- AI analysis toggle
- Real-time validation

### Report View
- Security score gauge
- Vulnerability list by severity
- Expandable details for each issue
- Color-coded severity badges
- AI insights panel

### AI Chat
- Floating button (bottom-right)
- Chat window with message history
- Context-aware conversations
- Typing indicators
- Auto-scroll to latest message

---

## 🔐 Security Considerations

### Wallet Integration
- Read-only connection (no transaction signing)
- Auto-disconnect on wallet changes
- Session persistence with secure storage
- Protected routes require authentication

### API Security
- CORS configuration for allowed origins
- Environment variable validation
- Input sanitization
- Error handling without sensitive data leaks

### AI Usage
- API key stored securely in backend
- Rate limiting recommended for production
- Context window management (last 5 messages)
- Response validation and sanitization

---

## 🚢 Deployment

### 🚀 Quick Deploy to Vercel (Recommended)

The easiest way to deploy AlgoCodeFort is using Vercel:

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy Backend:**
   ```bash
   cd backend
   vercel --prod
   # Add environment variables:
   # - ANTHROPIC_API_KEY
   # - CORS_ORIGIN (frontend URL)
   ```

3. **Deploy Frontend:**
   ```bash
   cd frontend
   vercel --prod
   # Add environment variable:
   # - VITE_API_URL (backend URL)
   ```

4. **Or use the deployment script:**
   ```bash
   ./deploy-vercel.sh
   ```

📚 **See [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md) for detailed step-by-step instructions.**

### Alternative: Backend Deployment (Railway/Render/Heroku)

1. Set environment variables:
   - `ANTHROPIC_API_KEY`
   - `CORS_ORIGIN` (your frontend URL)
   - `PORT` (provided by platform)

2. Build command:
   ```bash
   npm run build
   ```

3. Start command:
   ```bash
   npm start
   ```

### Alternative: Frontend Deployment (Netlify)

1. Set environment variable:
   - `VITE_API_URL` (your backend URL)

2. Build command:
   ```bash
   npm run build
   ```

3. Output directory:
   ```
   dist
   ```

---

## 📊 Project Statistics

- **Backend**: ~1,500 lines of TypeScript
- **Frontend**: ~2,000 lines of TypeScript/TSX
- **Vulnerability Detectors**: 5 patterns
- **AI Integration**: Claude Sonnet 4
- **Test Coverage**: Sample vulnerable contract
- **Documentation**: 8 markdown files

---

## 🛠️ Development

### Code Structure

**Backend Patterns:**
- Parser → AST generation
- Detector → Pattern matching
- Service → AI analysis
- Route → API endpoints

**Frontend Patterns:**
- Context → Wallet state
- Components → UI building blocks
- Services → API communication
- Hooks → Reusable logic

### Adding New Detectors

1. Add detection logic to `vulnerabilityDetector.ts`
2. Define vulnerability ID (ALS-006, etc.)
3. Update `detectAll()` function
4. Test with sample contract
5. Document in README

### Customizing UI

- Colors: `tailwind.config.js`
- Editor theme: `Scanner.tsx`
- Animations: `framer-motion` props
- Icons: `lucide-react` library

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Report Bugs**: Open an issue with details
2. **Suggest Features**: Describe your idea
3. **Submit PRs**: Fork, branch, code, test, PR
4. **Improve Docs**: Fix typos, add examples
5. **Share Feedback**: Let us know your experience

### Development Workflow

```bash
# Fork the repo
git clone https://github.com/yourusername/AlgoCodeFort.git

# Create a feature branch
git checkout -b feature/amazing-feature

# Make your changes
# Test thoroughly
npm run dev

# Commit with clear messages
git commit -m "Add amazing feature"

# Push and create PR
git push origin feature/amazing-feature
```

---

## 📝 License

This project is licensed under the **MIT License**. See [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Algorand Foundation** - For the amazing blockchain platform
- **Anthropic** - For Claude AI capabilities
- **Pera Wallet** - For seamless wallet integration
- **Open Source Community** - For the incredible tools and libraries

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/AlgoCodeFort/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/AlgoCodeFort/discussions)
- **Email**: support@algocodefort.com
- **Twitter**: [@AlgoCodeFort](https://twitter.com/AlgoCodeFort)

---

## 🗺️ Roadmap

### Version 1.1 (Next Release)
- [ ] Additional vulnerability detectors (6-10)
- [ ] Support for PyTeal contracts
- [ ] Code diff comparison
- [ ] Historical scan tracking
- [ ] Export reports (PDF/JSON)

### Version 1.2 (Future)
- [ ] GitHub integration
- [ ] CI/CD pipeline scanning
- [ ] Multi-language support
- [ ] Advanced AI training on TEAL patterns
- [ ] Team collaboration features

### Version 2.0 (Vision)
- [ ] On-chain verification
- [ ] Automatic fix generation
- [ ] Bug bounty integration
- [ ] Real-time monitoring
- [ ] Audit report generation

---

## 📖 Additional Resources

- [Algorand Developer Portal](https://developer.algorand.org/)
- [TEAL Language Specification](https://developer.algorand.org/docs/get-details/dapps/avm/teal/)
- [Pera Wallet Documentation](https://docs.perawallet.app/)
- [Claude AI Documentation](https://docs.anthropic.com/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

---

<div align="center">

**Built with ❤️ for the Algorand Community**

⭐ **Star us on GitHub** | 🐦 **Follow on Twitter** | 💬 **Join our Discord**

[Website](https://algocodefort.com) • [Docs](https://docs.algocodefort.com) • [Blog](https://blog.algocodefort.com)

</div>
