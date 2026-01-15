'use client'

import { useWeb3 } from '@/context/Web3Context'
import { useDAO } from '@/hooks/useDAO'
import { useState } from 'react'

export default function CreateProposal({ onProposalCreated }: { onProposalCreated?: () => void }) {
  const { account } = useWeb3()
  const { createProposal, loading } = useDAO()
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!description.trim()) {
      setStatus({ type: 'error', message: 'Please enter a description' })
      return
    }

    if (!account) {
      setStatus({ type: 'error', message: 'Please connect your wallet first' })
      return
    }

    try {
      setStatus(null)
      await createProposal(description)
      setStatus({ type: 'success', message: 'Proposal created successfully!' })
      setDescription('')

      // Notify parent component to refresh proposals
      if (onProposalCreated) {
        setTimeout(onProposalCreated, 2000)
      }
    } catch (err: any) {
      setStatus({
        type: 'error',
        message: err.message || 'Failed to create proposal'
      })
    }
  }

  return (
    <div style={{
      padding: '1.5rem',
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      marginBottom: '2rem',
    }}>
      <h2 style={{ marginTop: 0 }}>Create New Proposal</h2>

      {!account ? (
        <p style={{ color: '#ff9800' }}>
          ⚠️ Please connect your wallet to create proposals
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="description" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Proposal Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter your proposal description..."
              rows={4}
              style={{
                width: '100%',
                padding: '0.75rem',
                fontSize: '1rem',
                borderRadius: '4px',
                border: '1px solid #ccc',
                fontFamily: 'inherit',
                resize: 'vertical',
              }}
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading || !description.trim()}
            style={{
              padding: '0.75rem 1.5rem',
              fontSize: '1rem',
              fontWeight: 'bold',
            }}
          >
            {loading ? 'Creating...' : '📝 Create Proposal'}
          </button>

          {status && (
            <div style={{
              marginTop: '1rem',
              padding: '0.75rem',
              borderRadius: '4px',
              backgroundColor: status.type === 'success' ? '#d4edda' : '#f8d7da',
              color: status.type === 'success' ? '#155724' : '#721c24',
              border: `1px solid ${status.type === 'success' ? '#c3e6cb' : '#f5c6cb'}`,
            }}>
              {status.message}
            </div>
          )}
        </form>
      )}
    </div>
  )
}
