import { DAY, VOTING_DAYS, type DaoSource, type Proposal } from './dao'

/** Follows the rules in contracts/DAO.sol, but lives only in this tab. */
export function createSandbox(): DaoSource {
  const now = Math.floor(Date.now() / 1000)
  const YOU = 'You'

  let proposals: Proposal[] = [
    { id: 3, description: 'Move the weekly call from Friday evening to Thursday lunch', voteCount: 7, deadline: now + 5.6 * DAY, proposer: 'Sample', hasVoted: false },
    { id: 2, description: 'Spend the leftover hackathon budget on a shared 3D printer', voteCount: 23, deadline: now + 1.3 * DAY, proposer: 'Sample', hasVoted: false },
    { id: 1, description: 'Publish our meeting notes for everyone to read', voteCount: 14, deadline: now - 2 * DAY, proposer: 'Sample', hasVoted: false },
  ]

  return {
    async list() {
      return proposals.map((proposal) => ({ ...proposal }))
    },
    async create(description) {
      const deadline = Math.floor(Date.now() / 1000) + VOTING_DAYS * DAY
      const id = proposals.length + 1
      proposals = [{ id, description, voteCount: 0, deadline, proposer: YOU, hasVoted: false }, ...proposals]
    },
    async vote(id) {
      proposals = proposals.map((proposal) =>
        proposal.id === id && !proposal.hasVoted
          ? { ...proposal, voteCount: proposal.voteCount + 1, hasVoted: true }
          : proposal
      )
    },
  }
}
