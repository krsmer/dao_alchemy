import DAO_ABI from '@/abi/DAO.json'
import { BrowserProvider, Contract, isAddress, isError, JsonRpcProvider, Network, toQuantity } from 'ethers'
import type { DaoSource, Proposal, TxStep } from './dao'
import { getEthereum } from './wallet'

const CHAIN_ID = Number(process.env.NEXT_PUBLIC_CHAIN_ID || 11155111) // Sepolia
const RPC_URL = process.env.NEXT_PUBLIC_RPC_URL || 'https://ethereum-sepolia-rpc.publicnode.com'
const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || ''
const MAX_LISTED = 40

const network = Network.from(CHAIN_ID)
const reader = new JsonRpcProvider(RPC_URL, network, { staticNetwork: network })

/** False when no address is configured or nothing is deployed there. Throws when the network can't be reached. */
export async function isDeployed(): Promise<boolean> {
  if (!isAddress(CONTRACT_ADDRESS)) return false
  return (await reader.getCode(CONTRACT_ADDRESS)) !== '0x'
}

export const contractAddress = CONTRACT_ADDRESS

async function writableContract() {
  const ethereum = getEthereum()
  if (!ethereum) throw new Error('No wallet found in this browser.')

  const chainId = toQuantity(CHAIN_ID)
  if (Number(await ethereum.request({ method: 'eth_chainId' })) !== CHAIN_ID) {
    await ethereum.request({ method: 'wallet_switchEthereumChain', params: [{ chainId }] })
  }
  const signer = await new BrowserProvider(ethereum).getSigner()
  return new Contract(CONTRACT_ADDRESS, DAO_ABI, signer)
}

async function send(method: 'createProposal' | 'vote', arg: string | number, onStep: (step: TxStep) => void) {
  onStep('wallet')
  const contract = await writableContract()
  const tx = await contract[method](arg)
  onStep('block')
  await tx.wait()
}

export const chainSource: DaoSource = {
  async list(account) {
    const contract = new Contract(CONTRACT_ADDRESS, DAO_ABI, reader)
    const count = Number(await contract.proposalCount())
    const ids = Array.from({ length: Math.min(count, MAX_LISTED) }, (_, i) => count - i)

    return Promise.all(
      ids.map(async (id): Promise<Proposal> => {
        const [proposal, hasVoted] = await Promise.all([
          contract.getProposal(id),
          account ? contract.hasVoted(id, account) : false,
        ])
        return {
          id,
          description: proposal.description,
          voteCount: Number(proposal.voteCount),
          deadline: Number(proposal.deadline),
          proposer: proposal.proposer,
          hasVoted,
        }
      })
    )
  },
  create: (description, onStep) => send('createProposal', description, onStep),
  vote: (id, onStep) => send('vote', id, onStep),
}

/** Turns wallet and contract errors into one plain sentence. */
export function explainError(err: unknown): string {
  if (isError(err, 'ACTION_REJECTED') || (err as { code?: number })?.code === 4001) {
    return 'You closed the request in your wallet. Nothing was sent.'
  }
  if (isError(err, 'INSUFFICIENT_FUNDS')) {
    return 'This wallet has no Sepolia ETH to pay the network fee. A faucet gives it for free.'
  }
  const text = String((err as { reason?: string })?.reason ?? (err as Error)?.message ?? '')
  if (text.includes('Already voted')) return 'This wallet has already voted on this proposal.'
  if (text.includes('Voting period has ended')) return 'Voting on this proposal has ended.'
  if (text.includes('No wallet found')) return text
  return 'The transaction did not go through. Check your wallet and try again.'
}
