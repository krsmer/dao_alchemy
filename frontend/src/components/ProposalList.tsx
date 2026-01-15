'use client'

import { useWeb3 } from '@/context/Web3Context'
import { Proposal, useDAO } from '@/hooks/useDAO'
import { useEffect, useState } from 'react'

export default function ProposalList({ refreshTrigger }: { refreshTrigger?: number }) {
  const { account } = useWeb3()
  const { getAllProposals, vote, hasVoted, loading } = useDAO()
  const [proposals, setProposals] = useState<Proposal[]>([])
  const [votedProposals, setVotedProposals] = useState<Set<string>>(new Set())
  const [votingId, setVotingId] = useState<string | null>(null)
  const [loadingProposals, setLoadingProposals] = useState(true)

  useEffect(() => {
    loadProposals()
  }, [refreshTrigger, account])

  const loadProposals = async () => {
    setLoadingProposals(true)
    try {
      const allProposals = await getAllProposals()
      setProposals(allProposals)

      // Check which proposals the user has voted on
      if (account) {
        const voted = new Set<string>()
        for (const proposal of allProposals) {
          const hasVotedOnProposal = await hasVoted(Number(proposal.id), account)
          if (hasVotedOnProposal) {
            voted.add(proposal.id.toString())
          }
        }
        setVotedProposals(voted)
      }
    } catch (err) {
      console.error('Error loading proposals:', err)
    } finally {
      setLoadingProposals(false)
    }
  }

  const handleVote = async (proposalId: bigint) => {
    if (!account) {
      alert('Please connect your wallet first')
      return
    }

    const id = proposalId.toString()
    setVotingId(id)

    try {
      await vote(Number(proposalId))
      alert('Vote submitted successfully!')

      // Refresh proposals
      await loadProposals()
    } catch (err: any) {
      alert(`Failed to vote: ${err.message}`)
    } finally {
      setVotingId(null)
    }
  }

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) * 1000)
    return date.toLocaleString()
  }

  const isExpired = (deadline: bigint) => {
    return Date.now() > Number(deadline) * 1000
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  if (loadingProposals) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <p>Loading proposals...</p>
      </div>
    )
  }

  if (proposals.length === 0) {
    return (
      <div style={{
        padding: '2rem',
        textAlign: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: '8px',
      }}>
        <h3>No Proposals Yet</h3>
        <p>Be the first to create a proposal!</p>
      </div>
    )
  }

  return (
    <div>
      <h2>All Proposals ({proposals.length})</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {proposals.map((proposal) => {
          const expired = isExpired(proposal.deadline)
          const hasUserVoted = votedProposals.has(proposal.id.toString())
          const isVoting = votingId === proposal.id.toString()

          return (
            <div
              key={proposal.id.toString()}
              style={{
                padding: '1.5rem',
                backgroundColor: expired ? '#f5f5f5' : '#fff',
                border: '1px solid #ddd',
                borderRadius: '8px',
                opacity: expired ? 0.7 : 1,
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '1rem',
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.5rem',
                  }}>
                    <h3 style={{ margin: 0 }}>Proposal #{proposal.id.toString()}</h3>
                    {expired && (
                      <span style={{
                        padding: '0.25rem 0.5rem',
                        backgroundColor: '#ff9800',
                        color: 'white',
                        borderRadius: '4px',
                        fontSize: '0.8rem',
                        fontWeight: 'bold',
                      }}>
                        ENDED
                      </span>
                    )}
                    {hasUserVoted && (
                      <span style={{
                        padding: '0.25rem 0.5rem',
                        backgroundColor: '#4caf50',
                        color: 'white',
                        borderRadius: '4px',
                        fontSize: '0.8rem',
                        fontWeight: 'bold',
                      }}>
                        ✓ VOTED
                      </span>
                    )}
                  </div>

                  <p style={{
                    fontSize: '1.1rem',
                    marginBottom: '1rem',
                    lineHeight: '1.5',
                  }}>
                    {proposal.description}
                  </p>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1rem',
                    fontSize: '0.9rem',
                    color: '#555',
                  }}>
                    <div>
                      <strong>Votes:</strong> {proposal.voteCount.toString()}
                    </div>
                    <div>
                      <strong>Proposer:</strong> {formatAddress(proposal.proposer)}
                    </div>
                    <div>
                      <strong>Deadline:</strong> {formatDate(proposal.deadline)}
                    </div>
                  </div>
                </div>

                <div style={{ marginLeft: '1rem' }}>
                  <button
                    onClick={() => handleVote(proposal.id)}
                    disabled={expired || hasUserVoted || isVoting || !account}
                    style={{
                      padding: '0.75rem 1.5rem',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      whiteSpace: 'nowrap',
                      backgroundColor: hasUserVoted ? '#4caf50' : undefined,
                    }}
                  >
                    {isVoting ? '⏳ Voting...' : hasUserVoted ? '✓ Voted' : expired ? '⏰ Ended' : '👍 Vote'}
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
