'use client'

import { useWeb3 } from '@/context/Web3Context'

export default function WalletConnect() {
  const { account, connectWallet, disconnectWallet, isConnecting, error } = useWeb3()

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <div style={{ marginBottom: '2rem' }}>
      {!account ? (
        <div>
          <button
            onClick={connectWallet}
            disabled={isConnecting}
            style={{
              padding: '0.75rem 1.5rem',
              fontSize: '1rem',
              fontWeight: 'bold',
            }}
          >
            {isConnecting ? 'Connecting...' : '🦊 Connect MetaMask'}
          </button>
          {error && (
            <p style={{ color: 'red', marginTop: '0.5rem', fontSize: '0.9rem' }}>
              {error}
            </p>
          )}
        </div>
      ) : (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          padding: '0.75rem 1rem',
          backgroundColor: '#e8f5e9',
          borderRadius: '8px',
          border: '2px solid #4caf50',
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '0.9rem', color: '#555' }}>Connected Wallet</div>
            <div style={{ fontWeight: 'bold', fontFamily: 'monospace' }}>
              {formatAddress(account)}
            </div>
          </div>
          <button
            onClick={disconnectWallet}
            style={{
              padding: '0.5rem 1rem',
              fontSize: '0.9rem',
              backgroundColor: '#f44336',
            }}
          >
            Disconnect
          </button>
        </div>
      )}
    </div>
  )
}
