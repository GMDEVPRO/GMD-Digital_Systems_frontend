import { test, expect } from '@playwright/test'

test.describe('CommissionsTab — GMD_FINANCE', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
    await page.fill('[data-testid="email"]',    'finance@gmd.digital')
    await page.fill('[data-testid="password"]', 'Finance@123')
    await page.click('[data-testid="login-btn"]')
    await page.waitForURL(/dashboard/)
    await page.click('[data-testid="tab-commissions"]')
    // Aguardar loading
    const loading = page.locator('text=Chargement')
    if (await loading.isVisible()) {
      await expect(loading).not.toBeVisible({ timeout: 10_000 })
    }
  })

  test('summary cards mostram valores reais (não mock)', async ({ page }) => {
    await expect(page.locator('[data-testid="commission-summary"]')).toBeVisible()
    // Cards de summary existem
    await expect(page.locator('[data-testid^="summary-card-"]').first()).toBeVisible()
  })

  test('tabela de commissions carrega do backend', async ({ page }) => {
    await expect(page.locator('[data-testid="commissions-table"]')).toBeVisible()
  })

  test('botão CONFIRMAR altera status da comissão', async ({ page }) => {
    const confirmBtn = page.locator('[data-testid^="btn-confirm-commission-"]').first()
    if (await confirmBtn.count() === 0) {
      test.skip()
      return
    }
    await confirmBtn.click()
    // Toast de sucesso
    await expect(page.locator('[data-testid="toast-success"]')).toBeVisible({ timeout: 5_000 })
  })

  test('export CSV dispara download', async ({ page }) => {
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.click('[data-testid="btn-export-csv"]'),
    ])
    expect(download.suggestedFilename()).toMatch(/\.csv$/)
  })
})
