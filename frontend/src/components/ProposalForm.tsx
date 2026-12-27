import { MAX_DESCRIPTION } from '@/lib/dao'
import { useState, type FormEvent } from 'react'

interface Props {
  busyLabel: string | null
  onSubmit: (description: string) => Promise<boolean>
}

export default function ProposalForm({ busyLabel, onSubmit }: Props) {
  const [text, setText] = useState('')
  const [missing, setMissing] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const description = text.trim()
    setMissing(!description)
    if (description && (await onSubmit(description))) setText('')
  }

  return (
    <form className="write" onSubmit={handleSubmit} noValidate>
      <label htmlFor="proposal">Write a proposal</label>
      <textarea
        id="proposal"
        rows={3}
        maxLength={MAX_DESCRIPTION}
        value={text}
        disabled={busyLabel !== null}
        placeholder="What should the group decide?"
        aria-invalid={missing}
        aria-describedby="proposal-help"
        onChange={(event) => {
          setText(event.target.value)
          setMissing(false)
        }}
      />
      <div className="write-foot">
        <span id="proposal-help" className={missing ? 'warn' : undefined}>
          {missing ? 'Write something first.' : `${text.length} / ${MAX_DESCRIPTION}`}
        </span>
        <button className="button solid" disabled={busyLabel !== null}>
          {busyLabel ?? 'Put it on the board'}
        </button>
      </div>
    </form>
  )
}
