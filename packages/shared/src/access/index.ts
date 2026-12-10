import type { Access, FieldAccess, Where } from 'payload'

/**
 * Roles mirror the source CMS: ADMIN manages users and settings, EDITOR edits and
 * publishes everything, AUTHOR writes posts. Role is stored on the user and saved to the JWT.
 */
export type Role = 'admin' | 'editor' | 'author'

interface RoleUser {
  role?: Role | null
}

const roleOf = (user: unknown): Role | undefined =>
  user && typeof user === 'object' && 'role' in user ? ((user as RoleUser).role ?? undefined) : undefined

export const isAdmin: Access = ({ req }) => roleOf(req.user) === 'admin'
export const isAdminField: FieldAccess = ({ req }) => roleOf(req.user) === 'admin'

export const isEditorOrAdmin: Access = ({ req }) => {
  const role = roleOf(req.user)
  return role === 'admin' || role === 'editor'
}

export const authenticated: Access = ({ req }) => Boolean(req.user)

/** Logged-in users see drafts; the public only sees published documents. */
export const publishedOrAuthenticated: Access = ({ req }) => {
  if (req.user) return true
  const published: Where = { _status: { equals: 'published' } }
  return published
}

/** Authors can only change their own posts; editors and admins can change any. */
export const ownPostOrEditor: Access = ({ req }) => {
  const role = roleOf(req.user)
  if (!req.user) return false
  if (role === 'admin' || role === 'editor') return true
  const own: Where = { author: { equals: req.user.id } }
  return own
}

export const anyone: Access = () => true
