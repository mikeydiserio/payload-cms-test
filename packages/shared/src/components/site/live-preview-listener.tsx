'use client';

import { RefreshRouteOnSave } from '@payloadcms/live-preview-react';
import { useRouter } from 'next/navigation';

/** Re-renders the server page whenever an editor saves in Payload's live preview pane. */
export function LivePreviewListener() {
  const router = useRouter();
  const serverURL = typeof window === 'undefined' ? '' : window.location.origin;
  return <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={serverURL} />;
}
