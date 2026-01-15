'use client'

import CreateProposal from '@/components/CreateProposal'
import ProposalList from '@/components/ProposalList'
import WalletConnect from '@/components/WalletConnect'
import { useState } from 'react'

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleProposalCreated = () => {
    // Trigger refresh of proposal list
    setRefreshTrigger(prev => prev + 1)
  }

  return (
    <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🗳️ DAO Application</h1>
        <p style={{ fontSize: '1.1rem', color: '#666' }}>
          Decentralized Autonomous Organization - Create and vote on proposals
        </p>
      </header>

      <WalletConnect />

      <div style={{ marginTop: '2rem' }}>
        <CreateProposal onProposalCreated={handleProposalCreated} />
      </div>

      <div style={{ marginTop: '2rem' }}>
        <ProposalList refreshTrigger={refreshTrigger} />
      </div>

      <footer style={{
        marginTop: '3rem',
        padding: '1.5rem',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
        textAlign: 'center',
        color: '#666',
        fontSize: '0.9rem',
      }}>
        <p><strong>How it works:</strong></p>
        <ol style={{ textAlign: 'left', maxWidth: '600px', margin: '1rem auto' }}>
          <li>Connect your MetaMask wallet</li>
          <li>Create a new proposal by describing what you want to vote on</li>
          <li>Other users can vote on proposals (one vote per wallet)</li>
          <li>Proposals are active for 7 days</li>
        </ol>
        <p style={{ marginTop: '1rem' }}>
          Built with Next.js, ethers.js, and Solidity
        </p>
      </footer>
    </main>
  )
}
