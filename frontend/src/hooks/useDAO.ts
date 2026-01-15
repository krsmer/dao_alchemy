import DAO_ABI from '@/abi/DAO.json'
import { useWeb3 } from '@/context/Web3Context'
import { ethers } from 'ethers'
import { useEffect, useState } from 'react'

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || ''

export interface Proposal {
  id: bigint
  description: string
  voteCount: bigint
  deadline: bigint
  executed: boolean
  proposer: string
}

export function useDAO() {
  const { provider, signer, account } = useWeb3()
  const [contract, setContract] = useState<ethers.Contract | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (signer && CONTRACT_ADDRESS) {
      const daoContract = new ethers.Contract(CONTRACT_ADDRESS, DAO_ABI, signer)
      setContract(daoContract)
    }
  }, [signer])

  const createProposal = async (description: string) => {
    if (!contract) throw new Error('Contract not initialized')

    setLoading(true)
    setError(null)

    try {
      const tx = await contract.createProposal(description)
      await tx.wait()
      return tx
    } catch (err: any) {
      console.error('Error creating proposal:', err)
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const vote = async (proposalId: number) => {
    if (!contract) throw new Error('Contract not initialized')

    setLoading(true)
    setError(null)

    try {
      const tx = await contract.vote(proposalId)
      await tx.wait()
      return tx
    } catch (err: any) {
      console.error('Error voting:', err)
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const getProposal = async (proposalId: number): Promise<Proposal> => {
    if (!contract) throw new Error('Contract not initialized')

    try {
      const proposal = await contract.getProposal(proposalId)
      return {
        id: proposal[0],
        description: proposal[1],
        voteCount: proposal[2],
        deadline: proposal[3],
        executed: proposal[4],
        proposer: proposal[5],
      }
    } catch (err: any) {
      console.error('Error getting proposal:', err)
      throw err
    }
  }

  const getProposalCount = async (): Promise<number> => {
    if (!contract) throw new Error('Contract not initialized')

    try {
      const count = await contract.proposalCount()
      return Number(count)
    } catch (err: any) {
      console.error('Error getting proposal count:', err)
      throw err
    }
  }

  const hasVoted = async (proposalId: number, voterAddress: string): Promise<boolean> => {
    if (!contract) throw new Error('Contract not initialized')

    try {
      return await contract.hasVoted(proposalId, voterAddress)
    } catch (err: any) {
      console.error('Error checking vote status:', err)
      throw err
    }
  }

  const getAllProposals = async (): Promise<Proposal[]> => {
    if (!contract) return []

    try {
      const count = await getProposalCount()
      const proposals: Proposal[] = []

      for (let i = 1; i <= count; i++) {
        const proposal = await getProposal(i)
        proposals.push(proposal)
      }

      return proposals.reverse() // Show newest first
    } catch (err: any) {
      console.error('Error getting all proposals:', err)
      return []
    }
  }

  return {
    contract,
    createProposal,
    vote,
    getProposal,
    getProposalCount,
    hasVoted,
    getAllProposals,
    loading,
    error,
  }
}
