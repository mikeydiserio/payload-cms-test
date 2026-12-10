/** Builds the draft-mode entry URL used by Payload live preview and the Preview button. */
export function previewUrl({ path, collection }: { path: string; collection: 'pages' | 'posts' }): string {
  const params = new URLSearchParams({ path, collection })
  return `/next/preview?${params.toString()}`
}
