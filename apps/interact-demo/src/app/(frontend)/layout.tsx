import './interact.css'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Providers } from '@payload-cms/shared/components/Providers'
import { SmoothScroll } from '@payload-cms/shared/components/ui/components/smooth-scroll'
import { SITE_URL } from '@payload-cms/shared/lib/payload/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Interact Australia',
    template: '%s | Interact Australia',
  },
  description: 'Interact Australia — disability support, community care and inclusive employment.',
}

export default function FrontendLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="interact-site">
        <SmoothScroll />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
