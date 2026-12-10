import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { safePreviewPath } from '@payload-cms/shared/lib/payload/preview'

export async function GET(request: Request): Promise<Response> {
  const path = safePreviewPath(new URL(request.url).searchParams.get('path'))
  const draft = await draftMode()
  draft.disable()
  redirect(path)
}
