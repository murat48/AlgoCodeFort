/**
 * Main Application with Pera Wallet Integration
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { WalletProvider, useWallet } from './contexts/WalletContext';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { Scanner } from './components/Scanner';
import { AIChat } from './components/AIChat';

function AppContent() {
  const { isConnected, address, connect, disconnect } = useWallet();

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
        <Header
          isConnected={isConnected}
          address={address || undefined}
          onConnect={connect}
          onDisconnect={disconnect}
        />
        <Routes>
          <Route
            path="/"
            element={
              <LandingPage
                onConnect={connect}
                isConnected={isConnected}
                address={address || undefined}
              />
            }
          />
          <Route
            path="/scanner"
            element={
              isConnected ? (
                <Scanner />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
        </Routes>
        
        {/* AI Chat - Only visible when wallet is connected */}
        {isConnected && <AIChat />}
      </div>
    </Router>
  );
}

function App() {
  return (
    <WalletProvider>
      <AppContent />
    </WalletProvider>
  );
}

export default App;
