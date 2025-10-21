/**
 * Claude AI Analyzer - Enhances vulnerability analysis with AI insights
 * 
 * Uses Anthropic's Claude API to provide:
 * - Detailed explanations of vulnerabilities
 * - Attack scenarios
 * - Specific fix recommendations with code
 * - Impact assessment
 */

import Anthropic from '@anthropic-ai/sdk';
import { Vulnerability } from '../detectors/vulnerabilityDetector.js';

// Initialize Anthropic client
let anthropic: Anthropic | null = null;

// Model seçimi - Environment variable'dan veya varsayılan değer
const CLAUDE_MODEL = process.env.CLAUDE_MODEL || 'claude-sonnet-4-20250514';

function getAnthropicClient(): Anthropic | null {
  if (!process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY === 'your_claude_api_key_here') {
    console.warn('⚠️  ANTHROPIC_API_KEY not configured. AI analysis disabled.');
    return null;
  }
  
  if (!anthropic) {
    anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
  }
  
  return anthropic;
}

export interface AIAnalysis {
  explanation: string;
  attackScenario: string;
  fixCode: string;
  impact: string;
}

/**
 * Analyze a vulnerability with Claude AI
 */
export async function analyzeWithClaude(
  vulnerability: Vulnerability,
  codeContext: string
): Promise<AIAnalysis | null> {
  const client = getAnthropicClient();
  
  if (!client) {
    return null;
  }
  
  try {
    const prompt = buildPrompt(vulnerability, codeContext);
    
    const message = await client.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }]
    });
    
    // Extract text content from response with proper type checking
    if (!message.content || message.content.length === 0) {
      throw new Error('No content in Claude response');
    }
    
    const content = message.content[0];
    
    if (!content || content.type !== 'text') {
      throw new Error('Unexpected response type from Claude');
    }
    
    // Parse JSON response - TypeScript now knows content is TextBlock with text property
    const analysis = parseClaudeResponse(content.text);
    return analysis;
    
  } catch (error) {
    console.error('❌ Claude API error:', error);
    
    // Return fallback analysis on error
    return {
      explanation: vulnerability.description,
      attackScenario: 'Unable to generate attack scenario (API error)',
      fixCode: '// Unable to generate fix code (API error)',
      impact: 'Unknown impact (API error)'
    };
  }
}

/**
 * Build the prompt for Claude
 */
function buildPrompt(vulnerability: Vulnerability, codeContext: string): string {
  return `You are an expert Algorand smart contract security auditor specializing in TEAL (Transaction Execution Approval Language).

Analyze this vulnerability found in a TEAL smart contract:

**Vulnerability ID**: ${vulnerability.id}
**Name**: ${vulnerability.name}
**Severity**: ${vulnerability.severity}
**Line**: ${vulnerability.line}
**Description**: ${vulnerability.description}

**Code Context**:
\`\`\`teal
${codeContext}
\`\`\`

Provide a detailed security analysis in JSON format with these fields:

{
  "explanation": "Clear explanation of why this is dangerous (2-3 sentences max)",
  "attackScenario": "Concrete example of how an attacker would exploit this (1-2 sentences)",
  "fixCode": "Exact TEAL code snippet to fix this issue (5-10 lines max, properly formatted)",
  "impact": "Potential damage if exploited (e.g., 'funds stolen', 'DoS attack', 'unauthorized access')"
}

Important:
- Be concise and technical
- Focus on Algorand/TEAL specific risks
- Provide working TEAL code in fixCode
- Use proper TEAL syntax and opcodes
- Keep responses short and actionable

Return ONLY valid JSON, no additional text.`;
}

/**
 * Parse Claude's response, handling both JSON and text formats
 */
function parseClaudeResponse(response: string): AIAnalysis {
  try {
    // Try to extract JSON from the response
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      
      return {
        explanation: parsed.explanation || 'No explanation provided',
        attackScenario: parsed.attackScenario || 'No attack scenario provided',
        fixCode: parsed.fixCode || '// No fix code provided',
        impact: parsed.impact || 'Unknown impact'
      };
    }
    
    // If no JSON found, try to parse the whole response as JSON
    const parsed = JSON.parse(response);
    return {
      explanation: parsed.explanation || 'No explanation provided',
      attackScenario: parsed.attackScenario || 'No attack scenario provided',
      fixCode: parsed.fixCode || '// No fix code provided',
      impact: parsed.impact || 'Unknown impact'
    };
    
  } catch (error) {
    console.error('Failed to parse Claude response:', error);
    
    // Return the raw response in a structured format
    return {
      explanation: response.slice(0, 200),
      attackScenario: 'Unable to parse attack scenario',
      fixCode: '// Unable to parse fix code',
      impact: 'Unable to determine impact'
    };
  }
}

/**
 * Analyze multiple vulnerabilities in batch (with rate limiting)
 */
export async function analyzeBatch(
  vulnerabilities: Array<{ vuln: Vulnerability; context: string }>
): Promise<Array<Vulnerability & Partial<AIAnalysis>>> {
  const client = getAnthropicClient();
  
  if (!client) {
    // Return vulnerabilities without AI analysis
    return vulnerabilities.map(v => v.vuln);
  }
  
  const results: Array<Vulnerability & Partial<AIAnalysis>> = [];
  
  // Process up to 5 vulnerabilities (to avoid rate limits and costs)
  const toProcess = vulnerabilities.slice(0, 5);
  
  for (const { vuln, context } of toProcess) {
    try {
      const analysis = await analyzeWithClaude(vuln, context);
      
      if (analysis) {
        results.push({ ...vuln, ...analysis });
      } else {
        results.push(vuln);
      }
      
      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
      
    } catch (error) {
      console.error(`Error analyzing vulnerability ${vuln.id} at line ${vuln.line}:`, error);
      results.push(vuln);
    }
  }
  
  // Add remaining vulnerabilities without AI analysis
  const remaining = vulnerabilities.slice(5).map(v => v.vuln);
  results.push(...remaining);
  
  return results;
}

