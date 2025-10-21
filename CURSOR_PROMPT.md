# AlgoCodeFort - Algorand Smart Contract Security Scanner

Build a complete security auditing tool for Algorand smart contracts using Claude API.

## Project Goal
Create a web app where users paste TEAL code, click "Scan", and get AI-powered security analysis with vulnerability detection.

## Tech Stack
- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript
- **AI**: Anthropic Claude API (claude-sonnet-4-5)
- **Code Editor**: Monaco Editor (VS Code editor for web)

## Project Structure
```
AlgoCodeFort/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Scanner.tsx
│   │   │   ├── ReportView.tsx
│   │   │   └── VulnerabilityCard.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── src/
│   │   ├── parsers/
│   │   │   └── tealParser.ts
│   │   ├── detectors/
│   │   │   └── vulnerabilityDetector.ts
│   │   ├── services/
│   │   │   └── claudeAnalyzer.ts
│   │   ├── routes/
│   │   │   └── scan.ts
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

## Setup Instructions

### Frontend Setup
```bash
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
npm install @monaco-editor/react lucide-react axios
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Backend Setup
```bash
mkdir backend && cd backend
npm init -y
npm install express cors dotenv @anthropic-ai/sdk
npm install -D typescript @types/express @types/node @types/cors tsx nodemon
npx tsc --init
```

### Environment Variables

**backend/.env:**
```
PORT=3001
ANTHROPIC_API_KEY=your_claude_api_key_here
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

**frontend/.env:**
```
VITE_API_URL=http://localhost:3001
```

## Core Features to Build

### 1. TEAL Parser (backend/src/parsers/tealParser.ts)

Create a parser that analyzes TEAL code and extracts:
- All opcodes and their line numbers
- External calls (`itxn_submit`, `itxn_begin`)
- Arithmetic operations (`+`, `-`, `*`, `/`, `addw`, `mulw`)
- State variables (`app_global_get/put`, `app_local_get/put`)
- Functions (labels ending with `:`)
- Control flow (branches: `bnz`, `bz`, `b`)

**Return Interface:**
```typescript
interface ParsedTEAL {
  ast: Array<{
    line: number;
    opcode: string;
    args: string[];
    raw: string;
  }>;
  externalCalls: number[];      // Line numbers with itxn_submit
  arithmeticOps: number[];      // Line numbers with +, -, *, /
  stateVars: Array<{
    name: string;
    line: number;
    type: 'global' | 'local';
    operation: 'get' | 'put';
  }>;
  functions: string[];
  metadata: {
    totalLines: number;
    version: string;
    complexity: number;
  };
}
```

### 2. Vulnerability Detector (backend/src/detectors/vulnerabilityDetector.ts)

Implement detection for these 5 vulnerabilities:

**ALS-001: Unchecked External Call**
- Pattern: `itxn_submit` without `assert` in next 5 lines
- Severity: HIGH
- Detection: Loop through externalCalls, check if next 5 lines contain `assert` or `err`

**ALS-002: Integer Overflow**
- Pattern: `+`, `*`, `addw`, `mulw` without bounds checking
- Severity: HIGH
- Detection: Find arithmetic ops, check if surrounded by comparison/assert

**ALS-003: Missing Access Control**
- Pattern: `app_global_put` without sender verification
- Severity: CRITICAL
- Detection: Find state writes, check if `txn Sender` is compared before

**ALS-004: Reentrancy Risk**
- Pattern: State change (`app_global_put`) after external call
- Severity: CRITICAL
- Detection: If any `app_global_put` appears after `itxn_submit` in same function

**ALS-005: Uninitialized State**
- Pattern: `app_global_get` without prior `app_global_put` in creation block
- Severity: MEDIUM
- Detection: Track gets/puts, flag gets without corresponding puts

**Return Interface:**
```typescript
interface Vulnerability {
  id: string;                    // e.g., "ALS-001"
  name: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  line: number;
  description: string;
  recommendation: string;
  confidence: number;            // 0.0 to 1.0
}
```

### 3. Claude AI Integration (backend/src/services/claudeAnalyzer.ts)

Use Claude API to enhance vulnerability analysis:
```typescript
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function analyzeWithClaude(
  vulnerability: Vulnerability,
  codeContext: string
): Promise<{
  explanation: string;
  attackScenario: string;
  fixCode: string;
  impact: string;
}> {
  const prompt = `You are an Algorand security expert. Analyze this vulnerability:

**Vulnerability**: ${vulnerability.name}
**Line**: ${vulnerability.line}
**Severity**: ${vulnerability.severity}

**Code Context**:
\`\`\`teal
${codeContext}
\`\`\`

Provide a JSON response with:
{
  "explanation": "Why this is dangerous (2 sentences max)",
  "attackScenario": "How attacker exploits this (1 sentence)",
  "fixCode": "Exact TEAL code to fix (5 lines max)",
  "impact": "Potential damage (e.g., 'funds stolen', 'DoS')"
}`;

  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-5-20250929',
    max_tokens: 1024,
    messages: [{ role: 'user', content: prompt }]
  });

  return JSON.parse(message.content[0].text);
}
```

### 4. API Endpoint (backend/src/routes/scan.ts)
```typescript
import express from 'express';

const router = express.Router();

router.post('/scan', async (req, res) => {
  try {
    const { code, useAI = true } = req.body;
    
    // Step 1: Parse TEAL
    const parsed = tealParser.parse(code);
    
    // Step 2: Detect vulnerabilities
    let vulnerabilities = detector.detectAll(parsed);
    
    // Step 3: Enhance with Claude (if enabled)
    if (useAI && process.env.ANTHROPIC_API_KEY) {
      vulnerabilities = await Promise.all(
        vulnerabilities.slice(0, 5).map(async (vuln) => {
          const context = getCodeContext(code, vuln.line);
          const aiAnalysis = await analyzeWithClaude(vuln, context);
          return { ...vuln, ...aiAnalysis };
        })
      );
    }
    
    // Step 4: Calculate security score
    const score = calculateScore(vulnerabilities);
    
    res.json({
      securityScore: score,
      vulnerabilities,
      totalIssues: vulnerabilities.length,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    res.status(500).json({ error: 'Scan failed', details: error.message });
  }
});

function calculateScore(vulns: Vulnerability[]): number {
  let score = 100;
  vulns.forEach(v => {
    if (v.severity === 'critical') score -= 25;
    else if (v.severity === 'high') score -= 15;
    else if (v.severity === 'medium') score -= 10;
    else score -= 5;
  });
  return Math.max(0, score);
}

function getCodeContext(code: string, line: number, window = 5): string {
  const lines = code.split('\n');
  const start = Math.max(0, line - window);
  const end = Math.min(lines.length, line + window);
  return lines.slice(start, end).join('\n');
}

export default router;
```

### 5. Frontend Scanner (frontend/src/components/Scanner.tsx)
```typescript
import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Shield, Loader2 } from 'lucide-react';
import { ReportView } from './ReportView';

export function Scanner() {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [useAI, setUseAI] = useState(true);

  const handleScan = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/scan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, useAI })
      });
      const data = await response.json();
      setReport(data);
    } catch (error) {
      console.error('Scan failed:', error);
      alert('Scan failed. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Shield className="w-10 h-10 text-purple-600" />
            <div>
              <h1 className="text-4xl font-bold text-gray-900">AlgoCodeFort</h1>
              <p className="text-gray-600">AI-Powered Smart Contract Security</p>
            </div>
          </div>
          
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={useAI}
              onChange={(e) => setUseAI(e.target.checked)}
              className="w-5 h-5 text-purple-600"
            />
            <span className="text-sm font-medium text-gray-700">
              Claude AI Analysis
            </span>
          </label>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Left: Code Editor */}
          <div className="bg-white rounded-xl shadow-xl overflow-hidden">
            <div className="bg-gray-800 px-6 py-3 text-white font-medium">
              TEAL Smart Contract
            </div>
            <div className="p-4">
              <Editor
                height="500px"
                defaultLanguage="python"
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value || '')}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false
                }}
              />
            </div>
            <div className="p-4 border-t">
              <button
                onClick={handleScan}
                disabled={loading || !code.trim()}
                className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing with Claude...
                  </>
                ) : (
                  <>
                    <Shield className="w-5 h-5" />
                    Scan Contract
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Results */}
          <div className="bg-white rounded-xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Security Report
            </h2>
            {report ? (
              <ReportView report={report} />
            ) : (
              <div className="flex items-center justify-center h-96 text-gray-400">
                <div className="text-center">
                  <Shield className="w-20 h-20 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Paste TEAL code and click scan</p>
                  <p className="text-sm mt-2">AI-powered security analysis</p>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
```

### 6. Report View (frontend/src/components/ReportView.tsx)
```typescript
export function ReportView({ report }) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getSeverityStyle = (severity: string) => {
    const styles = {
      critical: 'bg-red-100 text-red-800 border-red-300',
      high: 'bg-orange-100 text-orange-800 border-orange-300',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      low: 'bg-green-100 text-green-800 border-green-300'
    };
    return styles[severity] || styles.low;
  };

  return (
    <div className="space-y-6">
      
      {/* Security Score */}
      <div className={`text-center p-8 rounded-xl ${getScoreColor(report.securityScore)}`}>
        <div className="text-6xl font-bold mb-2">
          {report.securityScore}
        </div>
        <div className="text-lg font-medium">Security Score</div>
        <div className="text-sm mt-1 opacity-75">
          {report.totalIssues} issues found
        </div>
      </div>

      {/* Vulnerabilities */}
      <div className="space-y-4">
        {report.vulnerabilities.map((vuln, index) => (
          <div
            key={index}
            className={`border-l-4 p-4 rounded-r-lg ${getSeverityStyle(vuln.severity)}`}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-bold text-lg">{vuln.name}</h3>
                <p className="text-sm opacity-75">Line {vuln.line}</p>
              </div>
              <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-white bg-opacity-50">
                {vuln.severity}
              </span>
            </div>
            
            <p className="text-sm mb-3">{vuln.description}</p>
            
            {vuln.explanation && (
              <div className="bg-white bg-opacity-30 p-3 rounded mb-2">
                <p className="text-sm font-medium mb-1">🤖 AI Analysis:</p>
                <p className="text-sm">{vuln.explanation}</p>
              </div>
            )}
            
            {vuln.attackScenario && (
              <div className="bg-white bg-opacity-30 p-3 rounded mb-2">
                <p className="text-sm font-medium mb-1">⚠️ Attack Scenario:</p>
                <p className="text-sm">{vuln.attackScenario}</p>
              </div>
            )}
            
            {vuln.fixCode && (
              <details className="mt-3">
                <summary className="cursor-pointer text-sm font-bold">
                  💡 View Fix
                </summary>
                <pre className="mt-2 bg-gray-900 text-green-400 p-3 rounded text-xs overflow-x-auto">
{vuln.fixCode}
                </pre>
              </details>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}
```

## Test Sample Contract

Use this vulnerable TEAL code for testing:
```teal
#pragma version 8

// Vulnerable contract for testing AlgoCodeFort
txn ApplicationID
int 0
==
bnz creation

// ALS-003: Missing access control - no sender check
byte "balance"
app_global_get
int 1000000
+
// ALS-002: Integer overflow - no bounds check
store 0

byte "balance"
load 0
app_global_put

// ALS-001: Unchecked external call
itxn_begin
int pay
itxn_field TypeEnum
txn Accounts 1
itxn_field Receiver
int 100000
itxn_field Amount
itxn_submit
// Missing assert here

int 1
return

creation:
int 1
return
```

**Expected Output:**
- 3 vulnerabilities detected
- Security Score: ~30/100
- AI explanations for each vulnerability
- Specific fix recommendations

## Package.json Scripts

**backend/package.json:**
```json
{
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

**frontend/package.json:**
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  }
}
```

## Run Commands

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Visit: http://localhost:5173

## Important Notes

1. **Get Claude API Key**: Visit https://console.anthropic.com/ to get your API key
2. **TypeScript**: Use strict typing, no `any` types
3. **Error Handling**: Add try-catch blocks everywhere
4. **Comments**: Add helpful comments explaining complex logic
5. **Responsive**: Make UI work on mobile devices
6. **Testing**: Test with the sample contract provided

## Success Criteria

MVP is complete when:
- ✅ User can paste TEAL code
- ✅ Click scan triggers analysis
- ✅ Shows security score (0-100)
- ✅ Lists vulnerabilities with severity
- ✅ AI toggle works (with/without Claude)
- ✅ Claude provides detailed explanations
- ✅ Fix recommendations are shown
- ✅ UI is clean and responsive
- ✅ No console errors
- ✅ Works on Chrome, Firefox, Safari

---

**Now build this project step by step. Start with backend setup, then parser, then detectors, then Claude integration, finally frontend UI. Use modern best practices and make it production-ready.**