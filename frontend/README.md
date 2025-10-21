# AlgoCodeFort Frontend

React + TypeScript + Vite frontend for TEAL security scanner.

## Structure

```
src/
├── components/
│   ├── Scanner.tsx         # Main scanner interface
│   └── ReportView.tsx      # Results display
├── services/
│   └── api.ts              # Backend API client
├── App.tsx                 # Root component
├── main.tsx                # Entry point
└── index.css               # Global styles + Tailwind
```

## Development

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Features

- Monaco Editor for code editing
- Real-time vulnerability display
- AI-powered analysis toggle
- Responsive design with Tailwind CSS
- Beautiful gradient UI

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:3001)

