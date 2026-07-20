import { test, expect } from '@playwright/test'

test.describe('ClientsTab — EDUKIRA', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
    await page.fill('[data-testid="email"]',    'support@gmd.digital')
    await page.fill('[data-testid="password"]', 'Support@123')
    await page.click('[data-testid="login-btn"]')
    await page.waitForURL(/dashboard/)
    await page.click('[data-testid="tab-edukira-clients"]')
    const loading = page.locator('text=Chargement')
    if (await loading.isVisible()) {
      await expect(loading).not.toBeVisible({ timeout: 10_000 })
    }
  })

  test('lista de clientes carrega do backend', async ({ page }) => {
    await expect(page.locator('[data-testid="clients-table"]')).toBeVisible()
    await expect(page.locator('[data-testid^="client-row-"]').first()).toBeVisible()
  })

  test('filtro por status funciona', async ({ page }) => {
    await page.click('[data-testid="filter-ok"]')
    await page.waitForTimeout(300)
    const badges = page.locator('[data-testid^="client-status-"]')
    const count  = await badges.count()
    for (let i = 0; i < count; i++) {
      const text = await badges.nth(i).innerText()
      expect(text.toLowerCase()).toContain('actif')
    }
  })

  test('botão ACCÉDER abre modal de justificação', async ({ page }) => {
    await page.locator('[data-testid^="btn-access-"]').first().click()
    await expect(page.locator('[data-testid="modal-access"]')).toBeVisible()
    await expect(page.locator('[data-testid="input-reason"]')).toBeVisible()
  })

  test('ACCÉDER sem reason mostra erro', async ({ page }) => {
    await page.locator('[data-testid^="btn-access-"]').first().click()
    await page.click('[data-testid="btn-confirm-access"]')
    await expect(page.locator('[data-testid="toast-error"]')).toBeVisible({ timeout: 5_000 })
  })

  test('ACCÉDER com reason submete e fecha modal', async ({ page }) => {
    await page.locator('[data-testid^="btn-access-"]').first().click()
    await page.fill('[data-testid="input-reason"]', 'Suporte técnico — bug reportado')
    await page.click('[data-testid="btn-confirm-access"]')
    await expect(page.locator('[data-testid="modal-access"]')).not.toBeVisible({ timeout: 10_000 })
    await expect(page.locator('[data-testid="toast-success"]')).toBeVisible({ timeout: 5_000 })
  })

  test('pesquisa filtra clientes em tempo real', async ({ page }) => {
    const firstClientName = await page.locator('[data-testid^="client-row-"]').first()
      .locator('[data-testid="client-name"]').innerText()
    const query = firstClientName.substring(0, 4)

    await page.fill('[data-testid="search-clients"]', query)
    await page.waitForTimeout(300)

    const visible = page.locator('[data-testid^="client-row-"]')
    const count   = await visible.count()
    for (let i = 0; i < count; i++) {
      const text = await visible.nth(i).innerText()
      expect(text.toLowerCase()).toContain(query.toLowerCase())
    }
  })
})
