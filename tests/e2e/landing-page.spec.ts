import {expect, test} from '@playwright/test'

test('landing page displays the main sections', async ({page}) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/Harles Jujug/)
  await expect(page.locator('#layanan')).toBeVisible()
  await expect(page.locator('#keunggulan')).toBeVisible()
  await expect(page.locator('#cara-pesan')).toBeVisible()
  await expect(page.locator('#rating')).toBeVisible()
})

test('mobile navigation opens and closes', async ({page, isMobile}) => {
  test.skip(!isMobile, 'This scenario is for the mobile project')
  await page.goto('/')
  const menuButton = page.locator('.mobile-menu-button')
  await menuButton.click()
  await expect(page.locator('.mobile-menu.is-open')).toBeVisible()
  await page.locator('.mobile-menu-links a', {hasText: 'Layanan'}).click()
  await expect(page.locator('.mobile-menu.is-open')).toHaveCount(0)
})

test('service order form opens', async ({page}) => {
  await page.goto('/')
  await page.locator('.service-card .service-whatsapp').first().click()
  await expect(page.locator('.order-form-card')).toBeVisible()
  await expect(page.locator('.order-form-card h2')).toContainText(/Isi pesanan/i)
})
