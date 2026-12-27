export interface Proposal {
  id: number
  description: string
  voteCount: number
  /** Unix time in seconds */
  deadline: number
  proposer: string
  hasVoted: boolean
}

/** Steps a transaction goes through, so the UI can say what it is waiting for. */
export type TxStep = 'wallet' | 'block'

export interface DaoSource {
  list(account: string | null): Promise<Proposal[]>
  create(description: string, onStep: (step: TxStep) => void): Promise<void>
  vote(id: number, onStep: (step: TxStep) => void): Promise<void>
}

export const VOTING_DAYS = 7
export const DAY = 86_400
export const MAX_DESCRIPTION = 200

export function shortAddress(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`
}
