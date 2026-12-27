import { shortAddress, type Proposal } from '@/lib/dao'
import Days from './Days'
import Tally from './Tally'

interface Props {
  proposal: Proposal
  now: number
  busyLabel: string | null
  disabled: boolean
  onVote: () => void
}

export default function ProposalRow({ proposal, now, busyLabel, disabled, onVote }: Props) {
  const closed = proposal.deadline <= now
  const { proposer } = proposal

  return (
    <li className={closed ? 'row closed' : 'row'}>
      <span className="row-id">{proposal.id}</span>
      <div className="row-main">
        <h3>{proposal.description}</h3>
        <div className="row-meta">
          <Days deadline={proposal.deadline} now={now} />
          <span>
            by {proposer.startsWith('0x') ? <code title={proposer}>{shortAddress(proposer)}</code> : proposer.toLowerCase()}
          </span>
        </div>
        <Tally count={proposal.voteCount} />
      </div>
      <div className="row-side">
        <span className="row-count" aria-hidden="true">{proposal.voteCount}</span>
        {closed ? (
          <span className="row-state">Voting closed</span>
        ) : proposal.hasVoted ? (
          <span className="row-state voted">Your vote is in</span>
        ) : (
          <button className="button" onClick={onVote} disabled={disabled} aria-label={`Vote for proposal ${proposal.id}`}>
            {busyLabel ?? 'Vote for this'}
          </button>
        )}
      </div>
    </li>
  )
}
