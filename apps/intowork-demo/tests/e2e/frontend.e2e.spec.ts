import { test, expect } from '@playwright/test'

// Requires a seeded database (`pnpm seed`) and the dev server on :3000.
const BASE = 'http://localhost:3000'

test.describe('Frontend', () => {
  test('renders the seeded IntoWork homepage', async ({ page }) => {
    const response = await page.goto(BASE)
    expect(response?.status()).toBe(200)
    await expect(page).toHaveTitle(/IntoWork/)
    await expect(page.locator('header').first()).toBeVisible()
    await expect(page.locator('footer').first()).toBeVisible()
  })

  test('returns 404 for unknown pages', async ({ page }) => {
    const response = await page.goto(`${BASE}/this-page-does-not-exist`)
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { name: 'Page Not Found' })).toBeVisible()
  })

  test('serves the directory feed from the Locations collection', async ({ request }) => {
    const res = await request.get(`${BASE}/api/locations/feed?limit=3`)
    expect(res.ok()).toBe(true)
    const body = (await res.json()) as { items: unknown[]; total: number; categories: string[] }
    expect(body.items.length).toBeLessThanOrEqual(3)
    expect(body.total).toBeGreaterThan(0)
    expect(body.categories.length).toBeGreaterThan(0)
  })

  test('refuses draft preview without a session', async ({ request }) => {
    const res = await request.get(`${BASE}/next/preview?path=/`, { maxRedirects: 0 })
    expect(res.status()).toBe(403)
  })
})
