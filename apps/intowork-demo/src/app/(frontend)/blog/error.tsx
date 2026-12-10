'use client'

export default function ErrorBoundary({ retry }: { retry: () => void }) {
  return (
    <main>
      <h1>Blog unavailable</h1>
      <p>We could not load the blog.</p>
      <button type="button" onClick={retry}>Try again</button>
    </main>
  )
}
