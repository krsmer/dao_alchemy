import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="missing">
      <h1>Nothing is written here.</h1>
      <p><Link href="/">Back to the board</Link></p>
    </main>
  )
}
