# AlgoCodeFort Backend

Express + TypeScript backend for TEAL smart contract security analysis.

## Structure

```
src/
├── parsers/
│   └── tealParser.ts          # Parse TEAL code into AST
├── detectors/
│   └── vulnerabilityDetector.ts # Detect 5 vulnerability patterns
├── services/
│   └── claudeAnalyzer.ts       # AI-powered analysis via Claude
├── routes/
│   └── scan.ts                 # API endpoints
└── server.ts                   # Express server entry point
```

## Development

```bash
npm run dev      # Start with auto-reload
npm run build    # Compile TypeScript
npm start        # Run production build
```

## API Endpoints

### POST /api/scan
Scan TEAL contract

### GET /api/health
Health check

## Environment Variables

- `PORT` - Server port (default: 3001)
- `ANTHROPIC_API_KEY` - Claude API key
- `CORS_ORIGIN` - Allowed origin (default: http://localhost:5173)
- `NODE_ENV` - Environment (development/production)

