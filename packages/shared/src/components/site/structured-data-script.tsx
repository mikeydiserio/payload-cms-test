import {
  buildJsonLdGraph,
  resolvePublicSiteUrl,
  serializeJsonLd,
  type LayoutDeliveryPayload,
} from '../../lib/shared/index';
import { SITE_URL as SITE_BASE_URL } from '../../lib/payload/site';

/** Server-rendered JSON-LD for a published page. Previews publish nothing. */
export function StructuredDataScript({ payload }: { payload: LayoutDeliveryPayload }) {
  if (payload.mode !== 'live') return null;

  const graph = buildJsonLdGraph({ payload, siteUrl: resolvePublicSiteUrl(payload.site.siteUrl, SITE_BASE_URL) });
  if (graph['@graph'].length === 0) return null;

  // serializeJsonLd escapes every character that could end the script element.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }} />;
}
