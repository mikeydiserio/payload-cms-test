import config from '@payload-config'
import { getPayload } from 'payload'
import { seed } from './index'

/**
 * Entry for `pnpm seed`. `payload run` drops `--flags`, so options are bare words or env vars:
 *   pnpm seed refresh            (or SEED_REFRESH=1)        update existing pages
 *   pnpm seed allow-production   (or SEED_ALLOW_PRODUCTION=1)
 */
const args = new Set(process.argv.slice(2).map((arg) => arg.replace(/^--/, '')))
const refresh = args.has('refresh') || process.env.SEED_REFRESH === '1'
const allowProduction = args.has('allow-production') || process.env.SEED_ALLOW_PRODUCTION === '1'

if (process.env.NODE_ENV === 'production' && !allowProduction) {
  throw new Error('Refusing to seed demo content with NODE_ENV=production. Pass allow-production to override.')
}

const payload = await getPayload({ config })
try {
  await seed(payload, { refresh })
} finally {
  await payload.destroy()
}
process.exit(0)
