/**
 * TEAL Parser - Analyzes Algorand TEAL smart contract code
 * 
 * This parser extracts key information from TEAL code including:
 * - Abstract Syntax Tree (AST) with opcodes and arguments
 * - External calls (inner transactions)
 * - Arithmetic operations (potential overflow points)
 * - State variables (global/local storage access)
 * - Functions (labels)
 * - Metadata (version, complexity)
 */

export interface ParsedTEAL {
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
  functions: string[];           // Label names
  metadata: {
    totalLines: number;
    version: string;
    complexity: number;
  };
}

/**
 * Parse TEAL code and extract all relevant security-related information
 */
export function parseTEAL(code: string): ParsedTEAL {
  const lines = code.split('\n');
  
  const ast: ParsedTEAL['ast'] = [];
  const externalCalls: number[] = [];
  const arithmeticOps: number[] = [];
  const stateVars: ParsedTEAL['stateVars'] = [];
  const functions: string[] = [];
  
  let version = '8'; // Default version
  let complexity = 0;

  // Process each line
  lines.forEach((line, index) => {
    const lineNumber = index + 1;
    const trimmed = line.trim();
    
    // Skip empty lines and comments
    if (!trimmed || trimmed.startsWith('//')) {
      return;
    }
    
    // Extract version from pragma
    if (trimmed.startsWith('#pragma version')) {
      version = trimmed.split(' ')[2] || '8';
      return;
    }
    
    // Parse opcode and arguments
    const parts = trimmed.split(/\s+/);
    const opcode = parts[0] || '';
    const args = parts.slice(1);
    
    // Add to AST
    ast.push({
      line: lineNumber,
      opcode,
      args,
      raw: trimmed
    });
    
    // Detect function labels (ending with ':')
    if (opcode.endsWith(':')) {
      functions.push(opcode.slice(0, -1));
      complexity += 5; // Functions increase complexity
    }
    
    // Detect external calls (inner transactions)
    if (opcode === 'itxn_submit') {
      externalCalls.push(lineNumber);
      complexity += 10; // External calls are complex
    }
    
    // Detect arithmetic operations
    const arithmeticOpcodes = ['+', '-', '*', '/', 'addw', 'mulw', '%', 'exp'];
    if (arithmeticOpcodes.includes(opcode)) {
      arithmeticOps.push(lineNumber);
      complexity += 3;
    }
    
    // Detect state variable access
    if (opcode === 'app_global_get' || opcode === 'app_global_put') {
      const varName = args[0] || 'unknown';
      const operation = opcode.includes('get') ? 'get' : 'put';
      stateVars.push({
        name: varName,
        line: lineNumber,
        type: 'global',
        operation
      });
      complexity += 2;
    }
    
    if (opcode === 'app_local_get' || opcode === 'app_local_put') {
      const varName = args[1] || 'unknown'; // Local vars have account index first
      const operation = opcode.includes('get') ? 'get' : 'put';
      stateVars.push({
        name: varName,
        line: lineNumber,
        type: 'local',
        operation
      });
      complexity += 2;
    }
    
    // Detect branches (control flow adds complexity)
    const branchOpcodes = ['bnz', 'bz', 'b', 'callsub', 'retsub', 'switch', 'match'];
    if (branchOpcodes.includes(opcode)) {
      complexity += 2;
    }
  });

  return {
    ast,
    externalCalls,
    arithmeticOps,
    stateVars,
    functions,
    metadata: {
      totalLines: lines.length,
      version,
      complexity
    }
  };
}

/**
 * Get a specific line from the code (1-indexed)
 */
export function getLine(code: string, lineNumber: number): string {
  const lines = code.split('\n');
  return lines[lineNumber - 1] || '';
}

/**
 * Get lines in a range (inclusive, 1-indexed)
 */
export function getLines(code: string, start: number, end: number): string[] {
  const lines = code.split('\n');
  return lines.slice(start - 1, end);
}

/**
 * Check if a specific opcode exists in a line range
 */
export function hasOpcodeInRange(
  parsed: ParsedTEAL,
  opcodes: string[],
  startLine: number,
  endLine: number
): boolean {
  return parsed.ast.some(node => 
    node.line >= startLine && 
    node.line <= endLine && 
    opcodes.includes(node.opcode)
  );
}

/**
 * Get the function (label) that contains a specific line
 */
export function getFunctionForLine(parsed: ParsedTEAL, lineNumber: number): string | null {
  let currentFunction: string | null = null;
  
  for (const node of parsed.ast) {
    if (node.opcode.endsWith(':')) {
      currentFunction = node.opcode.slice(0, -1);
    }
    
    if (node.line === lineNumber) {
      return currentFunction;
    }
  }
  
  return currentFunction;
}

/**
 * Extract code context around a specific line (for AI analysis)
 */
export function getCodeContext(code: string, lineNumber: number, windowSize = 5): string {
  const lines = code.split('\n');
  const start = Math.max(0, lineNumber - windowSize - 1);
  const end = Math.min(lines.length, lineNumber + windowSize);
  
  return lines
    .slice(start, end)
    .map((line, idx) => {
      const actualLine = start + idx + 1;
      const marker = actualLine === lineNumber ? '→ ' : '  ';
      return `${marker}${actualLine}: ${line}`;
    })
    .join('\n');
}

