/**
 * AlgoCodeFort Backend Server
 * 
 * Express server providing security scanning API for Algorand TEAL smart contracts
 */

import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import scanRoutes from './routes/scan.js';
import chatRoutes from './routes/chat.js';

// Load environment variables
dotenv.config();

// Create Express app
const app = express();
const PORT = process.env.PORT || 3001;

// CORS Configuration - Allow multiple origins for Vercel deployments
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'https://algocodefort.vercel.app',
  process.env.CORS_ORIGIN
].filter(Boolean);

// Middleware
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin) return callback(null, true);
    
    // Check if origin is allowed or is a Vercel preview deployment
    if (allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

app.use(express.json({ limit: '10mb' })); // Support large TEAL contracts
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req: Request, _res: Response, next: NextFunction) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api', scanRoutes);
app.use('/api', chatRoutes);

// Root endpoint
app.get('/', (_req: Request, res: Response) => {
  res.json({
    name: 'AlgoCodeFort API',
    version: '1.0.0',
    description: 'AI-powered Algorand smart contract security scanner',
    endpoints: {
      scan: 'POST /api/scan',
      health: 'GET /api/health'
    },
    documentation: 'https://github.com/murat48/AlgoCodeFort'
  });
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ 
    error: 'Not found',
    message: 'The requested endpoint does not exist'
  });
});

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('💥 Unhandled error:', err);
  
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'An unexpected error occurred'
  });
});

// Start server
app.listen(PORT, () => {
  console.log('\n🛡️  AlgoCodeFort Backend Server');
  console.log('================================');
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 CORS enabled for: Vercel deployments + localhost`);
  console.log(`🤖 Claude AI: ${process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== 'your_claude_api_key_here' ? '✅ Enabled' : '❌ Disabled (set ANTHROPIC_API_KEY)'}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('================================\n');
  console.log('Ready to scan smart contracts! 🎯\n');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM received. Shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n👋 SIGINT received. Shutting down gracefully...');
  process.exit(0);
});

export default app;

