import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

/** Server-only: the Local API talks to the database directly. */
export const getPayloadClient = cache(() => getPayload({ config, cron: true }))
