import { draftMode, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayloadClient } from '@payload-cms/shared/lib/payload/client'
import { safePreviewPath } from '@payload-cms/shared/lib/payload/preview'

/**
 * Entered from the admin "Preview" button and the live-preview iframe
 * (`src/utilities/preview-url.ts`). Only logged-in Payload users may turn on draft mode.
 */
export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url)
  const path = safePreviewPath(searchParams.get('path'))

  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) {
    return new Response('You must be logged in to preview drafts.', { status: 403 })
  }

  const draft = await draftMode()
  draft.enable()
  redirect(path)
}
