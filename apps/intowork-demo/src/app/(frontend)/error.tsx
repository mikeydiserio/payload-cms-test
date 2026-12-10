'use client'

export default function ErrorBoundary({ retry }: { retry: () => void }) {
  return (
    <main>
      <h1>Page unavailable</h1>
      <p>We could not load this page.</p>
      <button type="button" onClick={retry}>Try again</button>
    </main>
  )
}
