/**
 * Scanner Component - Main interface for scanning TEAL smart contracts
 */

import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Shield, Loader2, AlertCircle } from 'lucide-react';
import { ReportView } from './ReportView';
import { scanContract, ScanResponse } from '../services/api';

/**
 * Sample TEAL contract for testing
 */
const SAMPLE_CONTRACT = `#pragma version 8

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
return`;

/**
 * Main Scanner Component
 */
export function Scanner() {
  const [code, setCode] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [report, setReport] = useState<ScanResponse | null>(null);
  const [useAI, setUseAI] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Handle scan button click
   */
  const handleScan = async () => {
    if (!code.trim()) {
      setError('Please enter some TEAL code to scan');
      return;
    }

    setLoading(true);
    setError(null);
    setReport(null);

    try {
      const result = await scanContract(code, useAI);
      setReport(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Scan failed';
      setError(errorMessage);
      console.error('Scan error:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Load sample contract
   */
  const loadSample = () => {
    setCode(SAMPLE_CONTRACT);
    setReport(null);
    setError(null);
  };

  /**
   * Clear editor
   */
  const clearCode = () => {
    setCode('');
    setReport(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Security Scanner
            </h1>
            <p className="text-gray-600">
              Analyze your TEAL smart contracts for vulnerabilities
            </p>
          </div>

          {/* AI Toggle */}
          <label className="flex items-center gap-3 cursor-pointer bg-white px-5 py-3 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <input
              type="checkbox"
              checked={useAI}
              onChange={(e) => setUseAI(e.target.checked)}
              className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
            />
            <span className="text-sm font-semibold text-gray-700">
              🤖 Claude AI Analysis
            </span>
          </label>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Code Editor */}
          <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
            {/* Editor Header */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="ml-3 text-white font-medium">
                  contract.teal
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={loadSample}
                  className="text-xs text-gray-300 hover:text-white px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 transition-colors"
                >
                  Load Sample
                </button>
                <button
                  onClick={clearCode}
                  className="text-xs text-gray-300 hover:text-white px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 transition-colors"
                >
                  Clear
                </button>
              </div>
            </div>

            {/* Monaco Editor */}
            <div className="p-4 bg-gray-50">
              <div className="rounded-lg overflow-hidden border border-gray-300">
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
                    scrollBeyondLastLine: false,
                    wordWrap: 'on',
                    automaticLayout: true,
                    tabSize: 2,
                    insertSpaces: true,
                  }}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <button
                onClick={handleScan}
                disabled={loading || !code.trim()}
                className={`w-full font-semibold py-4 px-6 rounded-lg transition-all flex items-center justify-center gap-3 text-lg ${
                  loading || !code.trim()
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Analyzing with Claude AI...
                  </>
                ) : (
                  <>
                    <Shield className="w-6 h-6" />
                    Scan Contract
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Results */}
          <div className="bg-white rounded-xl shadow-xl p-6 border border-gray-200">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <span className="text-3xl">📊</span>
              Security Report
            </h2>

            {/* Error State */}
            {error && (
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 flex items-start gap-4">
                <AlertCircle className="w-8 h-8 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-red-800 text-lg mb-2">
                    Scan Failed
                  </h3>
                  <p className="text-red-700 text-sm leading-relaxed">{error}</p>
                  <p className="text-red-600 text-xs mt-3">
                    Make sure the backend server is running on{' '}
                    <code className="bg-red-100 px-2 py-1 rounded">
                      http://localhost:3001
                    </code>
                  </p>
                </div>
              </div>
            )}

            {/* Report State */}
            {report && !error && <ReportView report={report} />}

            {/* Empty State */}
            {!report && !error && !loading && (
              <div className="flex items-center justify-center h-[600px] text-gray-400">
                <div className="text-center">
                  <Shield className="w-24 h-24 mx-auto mb-6 opacity-50" />
                  <h3 className="text-2xl font-semibold mb-3 text-gray-500">
                    Ready to Scan
                  </h3>
                  <p className="text-lg mb-2">
                    Paste your TEAL code and click "Scan Contract"
                  </p>
                  <p className="text-sm mt-4">
                    Or{' '}
                    <button
                      onClick={loadSample}
                      className="text-purple-600 font-semibold hover:underline"
                    >
                      load a sample contract
                    </button>
                  </p>
                </div>
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="flex items-center justify-center h-[600px]">
                <div className="text-center">
                  <Loader2 className="w-16 h-16 mx-auto mb-4 text-purple-600 animate-spin" />
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                    Analyzing Contract...
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {useAI
                      ? 'Using AI to detect vulnerabilities and generate fixes'
                      : 'Scanning for common vulnerability patterns'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

