/**
 * Wallet Context - Algorand wallet management
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { PeraWalletConnect } from '@perawallet/connect';

interface WalletContextType {
  isConnected: boolean;
  address: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
  showWalletModal: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

const peraWallet = new PeraWalletConnect();

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  // Check for existing connection on mount
  useEffect(() => {
    const handleDisconnect = () => {
      setAddress(null);
      setIsConnected(false);
    };

    // Safely try to reconnect
    peraWallet
      .reconnectSession()
      .then((accounts) => {
        if (peraWallet.connector) {
          peraWallet.connector.on('disconnect', handleDisconnect);
        }

        if (accounts && accounts.length > 0) {
          setAddress(accounts[0]);
          setIsConnected(true);
        }
      })
      .catch((error) => {
        console.log('No previous wallet session:', error);
        // Silently fail - this is normal on first visit
      });

    return () => {
      try {
        if (peraWallet.connector) {
          peraWallet.connector.off('disconnect');
        }
      } catch (error) {
        console.log('Cleanup error:', error);
      }
    };
  }, []);

  const connect = async () => {
    try {
      const accounts = await peraWallet.connect();
      
      if (peraWallet.connector) {
        peraWallet.connector.on('disconnect', () => {
          setAddress(null);
          setIsConnected(false);
        });
      }
      
      if (accounts && accounts.length > 0) {
        setAddress(accounts[0]);
        setIsConnected(true);
      }
    } catch (error: unknown) {
      console.error('Wallet connection error:', error);
      
      // Check if user just closed the modal
      if (error && typeof error === 'object' && 'data' in error) {
        const err = error as { data?: { type?: string } };
        if (err.data?.type === 'CONNECT_MODAL_CLOSED') {
          // User cancelled, don't show error
          return;
        }
      }
      
      // Show error for actual failures
      alert('Failed to connect wallet. Please make sure Pera Wallet is installed.');
    }
  };

  const disconnect = () => {
    peraWallet.disconnect();
    setAddress(null);
    setIsConnected(false);
  };

  const showWalletModal = () => {
    connect();
  };

  return (
    <WalletContext.Provider
      value={{
        isConnected,
        address,
        connect,
        disconnect,
        showWalletModal
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within WalletProvider');
  }
  return context;
}


