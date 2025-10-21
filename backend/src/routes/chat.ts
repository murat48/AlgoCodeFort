/**
 * Chat Routes - AI Chat endpoint for global assistant
 */

import express, { Request, Response } from 'express';
import Anthropic from '@anthropic-ai/sdk';

const router = express.Router();

const CLAUDE_MODEL = process.env.CLAUDE_MODEL || 'claude-sonnet-4-20250514';

// Initialize Anthropic client
function getAnthropicClient(): Anthropic | null {
  if (!process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY === 'your_claude_api_key_here') {
    console.warn('⚠️  ANTHROPIC_API_KEY not configured for chat.');
    return null;
  }
  
  return new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatRequest {
  message: string;
  history?: ChatMessage[];
}

/**
 * POST /api/chat
 * 
 * Global AI chat assistant endpoint
 */
router.post('/chat', async (req: Request, res: Response): Promise<void> => {
  try {
    const { message, history = [] } = req.body as ChatRequest;
    
    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    const client = getAnthropicClient();
    
    if (!client) {
      res.status(503).json({ 
        error: 'AI chat is not available',
        response: 'Sorry, the AI chat service is currently unavailable. Please make sure the ANTHROPIC_API_KEY is configured in the backend.'
      });
      return;
    }

    console.log('💬 Chat request received');

    // Build conversation history for Claude
    const conversationHistory: Anthropic.MessageParam[] = [];
    
    // Add previous messages (last 5 for context)
    history.slice(-5).forEach((msg) => {
      conversationHistory.push({
        role: msg.role,
        content: msg.content
      });
    });

    // Add current user message
    conversationHistory.push({
      role: 'user',
      content: message
    });

    // System prompt for the AI
    const systemPrompt = `You are an expert AI assistant specialized in Algorand blockchain and TEAL smart contract security. Your role is to help users understand:

- TEAL programming language and syntax
- Smart contract vulnerabilities and security best practices
- Algorand blockchain concepts
- How to write secure TEAL code
- Common attack vectors and how to prevent them
- Using the AlgoCodeFort security scanner effectively

Be concise, helpful, and technical when appropriate. Provide code examples when relevant. Keep responses under 200 words unless the user asks for detailed explanations.`;

    // Call Claude API
    const response = await client.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 1024,
      system: systemPrompt,
      messages: conversationHistory
    });

    // Extract text response
    const textContent = response.content.find(block => block.type === 'text');
    const responseText = textContent && textContent.type === 'text' 
      ? textContent.text 
      : 'Sorry, I could not generate a response.';

    console.log('✅ Chat response generated');

    res.json({
      response: responseText,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Chat error:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    res.status(500).json({
      error: 'Chat failed',
      response: 'Sorry, I encountered an error processing your message. Please try again.',
      details: errorMessage
    });
  }
});

export default router;


