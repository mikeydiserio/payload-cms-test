import type { LayoutDeliveryPayload } from '../../lib/shared/index'
import { LivePreviewListener } from './live-preview-listener'
import { PageRenderer } from './PageRenderer'
import { StructuredDataScript } from './structured-data-script'

/** Shared body of every CMS-rendered route (home, catch-all, blog post). */
export function CmsPage({ payload }: { payload: LayoutDeliveryPayload }) {
  return (
    <>
      {payload.mode === 'preview' ? <LivePreviewListener /> : null}
      <StructuredDataScript payload={payload} />
      <PageRenderer payload={payload} />
    </>
  )
}
