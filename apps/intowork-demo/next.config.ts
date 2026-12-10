import { fileURLToPath } from 'node:url'
import { createNextConfig } from '@payload-cms/shared/next-config'

export default createNextConfig(fileURLToPath(new URL('../../', import.meta.url)))
