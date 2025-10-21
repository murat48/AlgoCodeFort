/**
 * Landing Page - Welcome page with wallet connection
 */

import { motion } from 'framer-motion';
import { Shield, Zap, Brain, Lock, CheckCircle, ArrowRight, Wallet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface LandingPageProps {
  onConnect: () => void;
  isConnected: boolean;
  address?: string;
}

export function LandingPage({ onConnect, isConnected, address }: LandingPageProps) {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (isConnected) {
      navigate('/scanner');
    } else {
      onConnect();
    }
  };

  const features = [
    {
      icon: Shield,
      title: '5 Critical Detectors',
      description: 'Detect unchecked calls, overflows, access control, reentrancy, and uninitialized state'
    },
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Claude AI provides detailed explanations and fix recommendations'
    },
    {
      icon: Zap,
      title: 'Real-time Scanning',
      description: 'Instant security analysis with comprehensive reports'
    },
    {
      icon: Lock,
      title: 'Production Ready',
      description: 'Built with TypeScript, strict types, and security best practices'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 rounded-2xl">
              <Shield className="w-16 h-16 text-white" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            Algo<span className="text-purple-600">Code</span>Fort
          </h1>
          
          <p className="text-2xl text-gray-600 mb-4">
            AI-Powered Algorand Smart Contract Security Scanner
          </p>
          
          <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
            Detect vulnerabilities in your TEAL contracts with advanced AI analysis.
            Get detailed reports, attack scenarios, and fix recommendations in seconds.
          </p>

          {/* Wallet Connection Status */}
          {!isConnected && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-r from-purple-100 to-blue-100 border-2 border-purple-300 rounded-xl p-6 mb-8 max-w-xl mx-auto"
            >
              <div className="flex items-center justify-center gap-3 mb-3">
                <Wallet className="w-6 h-6 text-purple-600" />
                <h3 className="text-xl font-bold text-gray-900">
                  Connect Your Pera Wallet
                </h3>
              </div>
              <p className="text-gray-700 mb-4">
                To start scanning smart contracts, please connect your Algorand wallet using the button in the top right corner.
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                <Shield className="w-4 h-4" />
                <span>Secure • No permissions required • Read-only</span>
              </div>
            </motion.div>
          )}

          {/* CTA Buttons */}
          <div className="flex gap-4 justify-center mb-20">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold py-4 px-8 rounded-lg shadow-lg flex items-center gap-2 text-lg"
            >
              {isConnected ? (
                <>
                  Go to Scanner
                  <ArrowRight className="w-5 h-5" />
                </>
              ) : (
                <>
                  Connect Wallet & Start
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </motion.button>

            {isConnected && address && (
              <div className="bg-white px-6 py-4 rounded-lg shadow-md flex items-center gap-2 border border-green-200">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">
                  {address.slice(0, 6)}...{address.slice(-4)}
                </span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-20 bg-white rounded-2xl shadow-xl p-12 max-w-4xl mx-auto"
        >
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">5</div>
              <div className="text-gray-600">Vulnerability Types</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">AI</div>
              <div className="text-gray-600">Claude Powered</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
              <div className="text-gray-600">TypeScript</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}


