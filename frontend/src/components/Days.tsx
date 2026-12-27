import { DAY, VOTING_DAYS } from '@/lib/dao'

const closedOn = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

function label(deadline: number, now: number) {
  const left = deadline - now
  if (left <= 0) return `Closed ${closedOn.format(deadline * 1000)}`
  if (left < 3600) return 'Closes within the hour'
  if (left < DAY) return `Closes in ${Math.round(left / 3600)} h`
  const days = Math.round(left / DAY)
  return `${days} ${days === 1 ? 'day' : 'days'} left`
}

/** The seven voting days, crossed off as they pass. */
export default function Days({ deadline, now }: { deadline: number; now: number }) {
  const remaining = Math.min(VOTING_DAYS, Math.max(0, Math.ceil((deadline - now) / DAY)))
  return (
    <div className="days">
      <span className="day-boxes" aria-hidden="true">
        {Array.from({ length: VOTING_DAYS }, (_, i) => (
          <i key={i} className={i < VOTING_DAYS - remaining ? 'past' : undefined} />
        ))}
      </span>
      <span>{label(deadline, now)}</span>
    </div>
  )
}
