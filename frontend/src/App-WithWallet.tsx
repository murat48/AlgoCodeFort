/**
 * Main App Component with Routing and Wallet Integration
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WalletProvider, useWallet } from './contexts/WalletContext';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { Scanner } from './components/Scanner';
import { AIChat } from './components/AIChat';

function AppContent() {
  const { isConnected, address, connect, disconnect } = useWallet();

  return (
    <div className="min-h-screen bg-gray-50">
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
        <Route path="/scanner" element={<Scanner />} />
      </Routes>

      {/* Global AI Chat - Available on all pages */}
      <AIChat />
    </div>
  );
}

function App() {
  return (
    <Router>
      <WalletProvider>
        <AppContent />
      </WalletProvider>
    </Router>
  );
}

export default App;
