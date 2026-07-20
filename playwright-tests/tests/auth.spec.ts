import { test, expect } from '@playwright/test'

/**
 * Testes Playwright — Autenticação e RBAC frontend
 *
 * 1.  Login com credenciais válidas → redireciona para dashboard
 * 2.  Login com password errada → mensagem de erro visível
 * 3.  GMD_SUPPORT vê tab "Support" e não vê tab "Commissions"
 * 4.  GMD_FINANCE vê tab "Commissions" e não vê tab "Support"
 * 5.  Logout → redireciona para /login
 * 6.  URL /dashboard sem sessão → redireciona para /login
 * 7.  GMD_SUPPORT não vê tickets FINANCIAL no SupportTab
 * 8.  Seletor de língua FR↔EN funciona
 */

test.describe('Autenticação', () => {

  test('login válido redireciona para dashboard', async ({ page }) => {
    await page.goto('/login')
    await page.fill('[data-testid="email"]',    'support@gmd.digital')
    await page.fill('[data-testid="password"]', 'Support@123')
    await page.click('[data-testid="login-btn"]')
    await expect(page).toHaveURL(/dashboard/, { timeout: 10_000 })
    await expect(page.locator('[data-testid="dashboard"]')).toBeVisible()
  })

  test('password errada mostra erro', async ({ page }) => {
    await page.goto('/login')
    await page.fill('[data-testid="email"]',    'support@gmd.digital')
    await page.fill('[data-testid="password"]', 'WrongPass!')
    await page.click('[data-testid="login-btn"]')
    await expect(page.locator('[data-testid="login-error"]')).toBeVisible()
    await expect(page).toHaveURL('/login')
  })

  test('logout redireciona para /login', async ({ page }) => {
    // Login
    await page.goto('/login')
    await page.fill('[data-testid="email"]',    'support@gmd.digital')
    await page.fill('[data-testid="password"]', 'Support@123')
    await page.click('[data-testid="login-btn"]')
    await page.waitForURL(/dashboard/)

    // Logout
    await page.click('[data-testid="logout-btn"]')
    await expect(page).toHaveURL('/login', { timeout: 5_000 })
  })

  test('URL protegida sem sessão redireciona para /login', async ({ page }) => {
    await page.goto('/dashboard')
    await expect(page).toHaveURL('/login', { timeout: 5_000 })
  })
})

test.describe('RBAC — Visibilidade de tabs', () => {

  test('GMD_SUPPORT vê Support, não vê Commissions', async ({ page }) => {
    await page.goto('/login')
    await page.fill('[data-testid="email"]',    'support@gmd.digital')
    await page.fill('[data-testid="password"]', 'Support@123')
    await page.click('[data-testid="login-btn"]')
    await page.waitForURL(/dashboard/)

    await expect(page.locator('[data-testid="tab-support"]')).toBeVisible()
    await expect(page.locator('[data-testid="tab-commissions"]')).not.toBeVisible()
  })

  test('GMD_FINANCE vê Commissions, não vê Support', async ({ page }) => {
    await page.goto('/login')
    await page.fill('[data-testid="email"]',    'finance@gmd.digital')
    await page.fill('[data-testid="password"]', 'Finance@123')
    await page.click('[data-testid="login-btn"]')
    await page.waitForURL(/dashboard/)

    await expect(page.locator('[data-testid="tab-commissions"]')).toBeVisible()
    await expect(page.locator('[data-testid="tab-support"]')).not.toBeVisible()
  })
})
