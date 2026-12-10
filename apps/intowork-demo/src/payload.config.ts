import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createPayloadConfig } from '@payload-cms/shared/payload-config'
import { siteIdentity } from './site-identity'

export default createPayloadConfig({
  sourceDir: dirname(fileURLToPath(import.meta.url)),
  siteIdentity,
})
