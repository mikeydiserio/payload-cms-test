'use client'

import { useRowLabel } from '@payloadcms/ui'

interface NavRow {
  link?: { label?: string | null } | null
}

/** Shows the link label on collapsed navigation rows instead of "Item 01". */
export function NavRowLabel() {
  const { data, rowNumber } = useRowLabel<NavRow>()
  const label = data?.link?.label
  return <span>{label || `Link ${String((rowNumber ?? 0) + 1).padStart(2, '0')}`}</span>
}
