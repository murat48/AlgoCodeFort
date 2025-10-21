/**
 * Scan Routes - API endpoints for security scanning
 */

import express, { Request, Response } from 'express';
import { parseTEAL, getCodeContext } from '../parsers/tealParser.js';
import { detectAll, Vulnerability } from '../detectors/vulnerabilityDetector.js';
import { analyzeBatch } from '../services/claudeAnalyzer.js';

const router = express.Router();

/**
 * Request body interface
 */
interface ScanRequest {
  code: string;
  useAI?: boolean;
}

/**
 * Response interface
 */
interface ScanResponse {
  securityScore: number;
  vulnerabilities: Vulnerability[];
  totalIssues: number;
  timestamp: string;
  metadata?: {
    version: string;
    complexity: number;
    totalLines: number;
  };
}

/**
 * POST /api/scan
 * 
 * Main endpoint for scanning TEAL smart contracts
 */
router.post('/scan', async (req: Request, res: Response): Promise<void> => {
  try {
    const { code, useAI = true } = req.body as ScanRequest;
    
    // Validate input
    if (!code || typeof code !== 'string') {
      res.status(400).json({ 
        error: 'Invalid request', 
        details: 'Code must be a non-empty string' 
      });
      return;
    }
    
    if (code.trim().length === 0) {
      res.status(400).json({ 
        error: 'Invalid request', 
        details: 'Code cannot be empty' 
      });
      return;
    }
    
    console.log('🔍 Starting scan...');
    console.log(`   Lines: ${code.split('\n').length}`);
    console.log(`   AI Analysis: ${useAI ? 'enabled' : 'disabled'}`);
    
    // Step 1: Parse TEAL code
    console.log('📝 Parsing TEAL...');
    const parsed = parseTEAL(code);
    console.log(`   Found ${parsed.externalCalls.length} external calls`);
    console.log(`   Found ${parsed.arithmeticOps.length} arithmetic operations`);
    console.log(`   Found ${parsed.stateVars.length} state variables`);
    
    // Step 2: Detect vulnerabilities
    console.log('🔎 Detecting vulnerabilities...');
    let vulnerabilities = detectAll(parsed);
    console.log(`   Detected ${vulnerabilities.length} potential issues`);
    
    // Step 3: Enhance with Claude AI (if enabled)
    if (useAI && vulnerabilities.length > 0) {
      console.log('🤖 Analyzing with Claude AI...');
      
      const vulnsWithContext = vulnerabilities.map(vuln => ({
        vuln,
        context: getCodeContext(code, vuln.line, 5)
      }));
      
      vulnerabilities = await analyzeBatch(vulnsWithContext);
      console.log('   AI analysis complete');
    }
    
    // Step 4: Calculate security score
    const score = calculateSecurityScore(vulnerabilities);
    console.log(`✅ Scan complete. Security score: ${score}/100`);
    
    // Prepare response
    const response: ScanResponse = {
      securityScore: score,
      vulnerabilities,
      totalIssues: vulnerabilities.length,
      timestamp: new Date().toISOString(),
      metadata: {
        version: parsed.metadata.version,
        complexity: parsed.metadata.complexity,
        totalLines: parsed.metadata.totalLines
      }
    };
    
    res.json(response);
    
  } catch (error) {
    console.error('❌ Scan failed:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    res.status(500).json({ 
      error: 'Scan failed', 
      details: errorMessage 
    });
  }
});

/**
 * Calculate security score based on vulnerabilities
 * 
 * Scoring system:
 * - Start at 100
 * - Critical: -25 points each
 * - High: -15 points each
 * - Medium: -10 points each
 * - Low: -5 points each
 * - Minimum score: 0
 */
function calculateSecurityScore(vulnerabilities: Vulnerability[]): number {
  let score = 100;
  
  for (const vuln of vulnerabilities) {
    switch (vuln.severity) {
      case 'critical':
        score -= 25;
        break;
      case 'high':
        score -= 15;
        break;
      case 'medium':
        score -= 10;
        break;
      case 'low':
        score -= 5;
        break;
    }
  }
  
  return Math.max(0, score);
}

/**
 * GET /api/health
 * 
 * Health check endpoint
 */
router.get('/health', (_req: Request, res: Response) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    ai: process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== 'your_claude_api_key_here' 
      ? 'enabled' 
      : 'disabled'
  });
});

export default router;

