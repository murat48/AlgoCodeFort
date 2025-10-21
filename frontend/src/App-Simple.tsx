/**
 * Simple App - Test version without wallet
 */

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Scanner } from './components/Scanner';
import { Shield } from 'lucide-react';

function SimpleLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 flex items-center justify-center">
      <div className="text-center">
        <Shield className="w-24 h-24 text-purple-600 mx-auto mb-8" />
        <h1 className="text-6xl font-bold text-gray-900 mb-4">
          Algo<span className="text-purple-600">Code</span>Fort
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          AI-Powered Smart Contract Security Scanner
        </p>
        <Link
          to="/scanner"
          className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-8 rounded-lg text-lg"
        >
          Start Scanning →
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SimpleLanding />} />
        <Route path="/scanner" element={<Scanner />} />
      </Routes>
    </Router>
  );
}

export default App;

