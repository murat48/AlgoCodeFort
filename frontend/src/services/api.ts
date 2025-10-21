/**
 * API Service - Handles communication with the backend
 */

import axios, { AxiosError } from 'axios';

// Get API URL from environment or use default
const API_URL = import.meta.env.VITE_API_URL || 'https://algocodefortbcknd.vercel.app';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds timeout for AI analysis
});

/**
 * Vulnerability severity type
 */
export type Severity = 'critical' | 'high' | 'medium' | 'low';

/**
 * Vulnerability interface
 */
export interface Vulnerability {
  id: string;
  name: string;
  severity: Severity;
  line: number;
  description: string;
  recommendation: string;
  confidence: number;
  // AI-enhanced fields (optional)
  explanation?: string;
  attackScenario?: string;
  fixCode?: string;
  impact?: string;
}

/**
 * Scan response interface
 */
export interface ScanResponse {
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
 * Scan request interface
 */
export interface ScanRequest {
  code: string;
  useAI?: boolean;
}

/**
 * Error response interface
 */
export interface ApiError {
  error: string;
  details?: string;
}

/**
 * Scan TEAL smart contract code
 */
export async function scanContract(
  code: string,
  useAI: boolean = true
): Promise<ScanResponse> {
  try {
    const response = await api.post<ScanResponse>('/api/scan', {
      code,
      useAI,
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<ApiError>;
      
      if (axiosError.response) {
        // Server responded with error
        throw new Error(
          axiosError.response.data.details || 
          axiosError.response.data.error || 
          'Scan failed'
        );
      } else if (axiosError.request) {
        // Request made but no response
        throw new Error(
          'Cannot connect to backend server. Make sure the server is running on ' + API_URL
        );
      } else {
        // Error setting up request
        throw new Error(axiosError.message);
      }
    }
    
    throw new Error('An unexpected error occurred');
  }
}

/**
 * Check backend health
 */
export async function checkHealth(): Promise<{
  status: string;
  timestamp: string;
  ai: string;
}> {
  try {
    const response = await api.get('/api/health');
    return response.data;
  } catch (error) {
    throw new Error('Backend is not responding');
  }
}

/**
 * Get API base URL
 */
export function getApiUrl(): string {
  return API_URL;
}

