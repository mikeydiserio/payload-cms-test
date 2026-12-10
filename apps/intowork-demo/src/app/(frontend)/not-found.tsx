import Link from 'next/link'

export default function NotFound() {
  return (
    <main style={{ padding: '96px 24px', textAlign: 'center' }}>
      <h1>Page Not Found</h1>
      <p>The page you are looking for does not exist or has moved.</p>
      <p>
        <Link href="/">Back to the homepage</Link>
      </p>
    </main>
  )
}
