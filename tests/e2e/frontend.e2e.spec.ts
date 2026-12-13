import { test, expect } from '@playwright/test'

/**
 * Front-end smoke tests.
 *
 * Runs against the local dev server by default. Point it at any deployment
 * with E2E_BASE_URL, e.g.
 *   E2E_BASE_URL=https://simonstownrental.com pnpm test:e2e
 *
 * Expects at least one published property in the database.
 */
const BASE = process.env.E2E_BASE_URL || 'http://localhost:3000'

test.describe('Frontend', () => {
  test('home page shows its headline and calls to action', async ({ page }) => {
    await page.goto(BASE)
    await expect(page).toHaveTitle(/Simon.s Town Rental/)

    const hero = page.locator('main section').first()
    await expect(hero.locator('h1')).toBeVisible()

    // The hero text fades in. It once shipped fully transparent because the
    // animation was missing — "visible" to a test, invisible to a visitor —
    // so check the opacity itself.
    const fadedIn = hero.locator('.stagger-children > *')
    expect(await fadedIn.count()).toBeGreaterThan(0)
    for (const element of await fadedIn.all()) {
      await expect(element).toHaveCSS('opacity', '1')
    }

    await expect(hero.getByRole('link').first()).toBeVisible()
  })

  test('menu links to the property or the property list', async ({ page }) => {
    await page.goto(BASE)
    const propertyLink = page.locator('header nav a[href^="/property"]').first()
    await expect(propertyLink).toBeVisible()

    await propertyLink.click()
    await expect(page).toHaveURL(/\/property/)
    await expect(page.locator('h1').first()).toBeVisible()
  })

  for (const path of ['/history', '/family', '/area-guide', '/contact']) {
    test(`${path} loads with a single main heading`, async ({ page }) => {
      const response = await page.goto(BASE + path)
      expect(response?.status()).toBe(200)
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page.locator('h1')).not.toBeEmpty()
    })
  }

  test('contact page has a working enquiry form', async ({ page }) => {
    await page.goto(`${BASE}/contact`)
    await expect(page.locator('form')).toBeVisible()
    await expect(page.getByRole('button', { name: /enquiry/i })).toBeVisible()
  })

  test('an unknown address returns "not found"', async ({ page }) => {
    const response = await page.goto(`${BASE}/this-page-does-not-exist`)
    expect(response?.status()).toBe(404)
  })

  test('sitemap lists the home page and a property', async ({ request }) => {
    const response = await request.get(`${BASE}/sitemap.xml`)
    expect(response.status()).toBe(200)
    const xml = await response.text()
    expect(xml).toContain('<loc>https://simonstownrental.com</loc>')
    expect(xml).toMatch(/<loc>https:\/\/simonstownrental\.com\/property\/[^<]+<\/loc>/)
  })
})
