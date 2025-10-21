/**
 * ReportView Component - Displays security scan results
 */

// import React from 'react';
import { ScanResponse, Vulnerability, Severity } from '../services/api';

interface ReportViewProps {
  report: ScanResponse;
}

/**
 * Get color classes based on security score
 */
function getScoreColor(score: number): string {
  if (score >= 80) return 'text-green-600 bg-green-50 border-green-200';
  if (score >= 60) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  if (score >= 40) return 'text-orange-600 bg-orange-50 border-orange-200';
  return 'text-red-600 bg-red-50 border-red-200';
}

/**
 * Get severity badge styling
 */
function getSeverityStyle(severity: Severity): string {
  const styles = {
    critical: 'bg-red-100 text-red-800 border-red-300',
    high: 'bg-orange-100 text-orange-800 border-orange-300',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    low: 'bg-green-100 text-green-800 border-green-300',
  };
  return styles[severity] || styles.low;
}

/**
 * Get emoji for severity
 */
function getSeverityEmoji(severity: Severity): string {
  const emojis = {
    critical: '🔴',
    high: '🟠',
    medium: '🟡',
    low: '🟢',
  };
  return emojis[severity] || '⚪';
}

/**
 * Vulnerability Card Component
 */
function VulnerabilityCard({ vuln }: { vuln: Vulnerability }) {
  return (
    <div
      className={`border-l-4 p-5 rounded-r-lg shadow-sm hover:shadow-md transition-shadow ${getSeverityStyle(
        vuln.severity
      )}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">{getSeverityEmoji(vuln.severity)}</span>
            <h3 className="font-bold text-lg">{vuln.name}</h3>
          </div>
          <p className="text-sm opacity-75 font-medium">
            {vuln.id} • Line {vuln.line} • Confidence: {Math.round(vuln.confidence * 100)}%
          </p>
        </div>
        <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-white bg-opacity-60 border">
          {vuln.severity}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm mb-3 leading-relaxed">{vuln.description}</p>

      {/* AI Analysis Section */}
      {vuln.explanation && (
        <div className="bg-white bg-opacity-40 p-3 rounded-lg mb-2 border border-current border-opacity-20">
          <p className="text-sm font-semibold mb-1 flex items-center gap-2">
            🤖 AI Analysis
          </p>
          <p className="text-sm leading-relaxed">{vuln.explanation}</p>
        </div>
      )}

      {/* Attack Scenario */}
      {vuln.attackScenario && (
        <div className="bg-white bg-opacity-40 p-3 rounded-lg mb-2 border border-current border-opacity-20">
          <p className="text-sm font-semibold mb-1 flex items-center gap-2">
            ⚠️ Attack Scenario
          </p>
          <p className="text-sm leading-relaxed">{vuln.attackScenario}</p>
        </div>
      )}

      {/* Impact */}
      {vuln.impact && (
        <div className="bg-white bg-opacity-40 p-3 rounded-lg mb-2 border border-current border-opacity-20">
          <p className="text-sm font-semibold mb-1 flex items-center gap-2">
            💥 Potential Impact
          </p>
          <p className="text-sm leading-relaxed font-medium">{vuln.impact}</p>
        </div>
      )}

      {/* Fix Code */}
      {vuln.fixCode && (
        <details className="mt-3">
          <summary className="cursor-pointer text-sm font-bold hover:underline flex items-center gap-2">
            💡 View Fix Recommendation
          </summary>
          <pre className="mt-2 bg-gray-900 text-green-400 p-3 rounded-lg text-xs overflow-x-auto border border-gray-700">
            {vuln.fixCode}
          </pre>
        </details>
      )}

      {/* Generic Recommendation */}
      {!vuln.fixCode && (
        <div className="mt-3 pt-3 border-t border-current border-opacity-20">
          <p className="text-sm font-semibold mb-1">📋 Recommendation:</p>
          <p className="text-sm italic">{vuln.recommendation}</p>
        </div>
      )}
    </div>
  );
}

/**
 * Main ReportView Component
 */
export function ReportView({ report }: ReportViewProps) {
  return (
    <div className="space-y-6 max-h-[700px] overflow-y-auto pr-2">
      {/* Security Score Card */}
      <div
        className={`text-center p-8 rounded-xl shadow-lg border-2 ${getScoreColor(
          report.securityScore
        )}`}
      >
        <div className="text-7xl font-bold mb-2">{report.securityScore}</div>
        <div className="text-xl font-semibold mb-1">Security Score</div>
        <div className="text-sm opacity-80">
          {report.totalIssues} {report.totalIssues === 1 ? 'issue' : 'issues'} found
        </div>
        
        {/* Metadata */}
        {report.metadata && (
          <div className="mt-4 pt-4 border-t border-current border-opacity-20 text-sm space-y-1">
            <div>TEAL Version {report.metadata.version}</div>
            <div>Complexity Score: {report.metadata.complexity}</div>
            <div>{report.metadata.totalLines} lines of code</div>
          </div>
        )}
      </div>

      {/* Vulnerabilities List */}
      {report.vulnerabilities.length > 0 ? (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            🔍 Detected Vulnerabilities
          </h3>
          {report.vulnerabilities.map((vuln, index) => (
            <VulnerabilityCard key={`${vuln.id}-${vuln.line}-${index}`} vuln={vuln} />
          ))}
        </div>
      ) : (
        <div className="text-center p-8 bg-green-50 rounded-xl border-2 border-green-200">
          <div className="text-5xl mb-3">✅</div>
          <h3 className="text-xl font-bold text-green-800 mb-2">
            No Vulnerabilities Found!
          </h3>
          <p className="text-green-700 text-sm">
            Your smart contract passed all security checks.
          </p>
        </div>
      )}

      {/* Timestamp */}
      <div className="text-xs text-gray-500 text-center">
        Scanned at {new Date(report.timestamp).toLocaleString()}
      </div>
    </div>
  );
}

