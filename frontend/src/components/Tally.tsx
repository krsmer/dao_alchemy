const MAX_STROKES = 50

/** Small fixed wobble per stroke, so marks look drawn by hand but never jump between renders. */
function wobble(n: number) {
  return ((n * 37) % 11) / 11 - 0.5
}

/** Votes as tally marks: four strokes and a slash make five. */
export default function Tally({ count }: { count: number }) {
  const shown = Math.min(count, MAX_STROKES)
  const groups = Array.from({ length: Math.ceil(shown / 5) }, (_, g) => Math.min(5, shown - g * 5))

  return (
    <div className="tally" role="img" aria-label={`${count} ${count === 1 ? 'vote' : 'votes'}`}>
      {groups.map((size, g) => (
        <svg key={g} viewBox="0 0 58 48" width="58" height="48" aria-hidden="true">
          {Array.from({ length: Math.min(size, 4) }, (_, i) => {
            const n = g * 5 + i
            const x = 10 + i * 11
            return <path key={i} className="stroke" pathLength={1} d={`M${x + wobble(n) * 4} ${5 + wobble(n + 3) * 4} Q${x + wobble(n + 5) * 5} 24 ${x + wobble(n + 1) * 4} ${43 + wobble(n + 7) * 4}`} />
          })}
          {size === 5 && <path className="stroke" pathLength={1} d={`M2 ${35 + wobble(g) * 6} Q28 26 54 ${11 + wobble(g + 4) * 6}`} />}
        </svg>
      ))}
    </div>
  )
}
