// @ts-check
const { test, expect } = require('@playwright/test');

const BASE = 'http://localhost/websystem';

test.describe('IT 306 Group 2 Web System', () => {

  // ──────────────────────────────────────────
  //  LOGIN PAGE
  // ──────────────────────────────────────────

  test('Login page loads correctly', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('.auth-header h1')).toHaveText('Welcome Back');
    await expect(page.locator('.auth-header p')).toContainText('IT 306');
    await expect(page.locator('#loginForm')).toBeVisible();
    await expect(page.locator('#username')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
  });

  test('Login shows validation errors for empty fields', async ({ page }) => {
    await page.goto(BASE);
    await page.click('#loginBtn');
    await expect(page.locator('#usernameError')).toHaveClass(/show/);
    await expect(page.locator('#usernameError')).toContainText('required');
  });

  test('Login link navigates to register page', async ({ page }) => {
    await page.goto(BASE);
    await page.click('.auth-footer a');
    await expect(page).toHaveURL(/register\.php/);
  });

  // ──────────────────────────────────────────
  //  REGISTRATION PAGE
  // ──────────────────────────────────────────

  test('Register page loads correctly', async ({ page }) => {
    await page.goto(BASE + '/register.php');
    await expect(page.locator('.auth-header h1')).toHaveText('Create Account');
    await expect(page.locator('#registerForm')).toBeVisible();
    await expect(page.locator('#firstName')).toBeVisible();
    await expect(page.locator('#lastName')).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.locator('#regUsername')).toBeVisible();
    await expect(page.locator('#regPassword')).toBeVisible();
    await expect(page.locator('#confirmPassword')).toBeVisible();
  });

  test('Register shows validation errors for empty fields', async ({ page }) => {
    await page.goto(BASE + '/register.php');
    await page.click('#registerBtn');
    await expect(page.locator('#firstNameError')).toHaveClass(/show/);
  });

  test('Register link navigates back to login', async ({ page }) => {
    await page.goto(BASE + '/register.php');
    await page.click('.auth-footer a');
    await expect(page).toHaveURL(/index\.php/);
  });

  test('Register a new user and verify redirect', async ({ page }) => {
    await page.goto(BASE + '/register.php');
    await page.fill('#firstName', 'Test');
    await page.fill('#lastName', 'User');
    await page.fill('#email', 'testuser' + Date.now() + '@test.com');
    await page.fill('#regUsername', 'testuser' + Date.now());
    await page.fill('#regPassword', 'password123');
    await page.fill('#confirmPassword', 'password123');
    await page.click('#registerBtn');

    // Should show success alert
    await expect(page.locator('#alertMessage')).toContainText('Account created', { timeout: 10000 });
    // Should redirect to login
    await expect(page).toHaveURL(/index\.php/, { timeout: 5000 });
  });

  // ──────────────────────────────────────────
  //  LOGIN + DASHBOARD FLOW
  // ──────────────────────────────────────────

  test('Login with valid credentials redirects to dashboard', async ({ page }) => {
    await page.goto(BASE);
    await page.fill('#username', 'Westlie');
    await page.fill('#password', '123456789');
    await page.click('#loginBtn');

    // Should redirect to dashboard
    await expect(page).toHaveURL(/dashboard\.php/, { timeout: 10000 });
  });

  test('Dashboard shows welcome IT 306 GROUP 2 message', async ({ page }) => {
    // Login first
    await page.goto(BASE);
    await page.fill('#username', 'Westlie');
    await page.fill('#password', '123456789');
    await page.click('#loginBtn');
    await expect(page).toHaveURL(/dashboard\.php/, { timeout: 10000 });

    // Check welcome message
    await expect(page.locator('.welcome-content h1')).toContainText('IT 306 GROUP 2');
  });

  test('Dashboard sidebar is visible with all member links', async ({ page }) => {
    await page.goto(BASE);
    await page.fill('#username', 'Westlie');
    await page.fill('#password', '123456789');
    await page.click('#loginBtn');
    await expect(page).toHaveURL(/dashboard\.php/, { timeout: 10000 });

    // Check sidebar links
    await expect(page.locator('.nav-link[data-page="westlie"]')).toBeVisible();
    await expect(page.locator('.nav-link[data-page="derick"]')).toBeVisible();
    await expect(page.locator('.nav-link[data-page="mharc"]')).toBeVisible();
    await expect(page.locator('.nav-link[data-page="cyra"]')).toBeVisible();
    await expect(page.locator('.nav-link[data-page="eunice"]')).toBeVisible();
  });

  // ──────────────────────────────────────────
  //  INDIVIDUAL MEMBER PAGES
  // ──────────────────────────────────────────

  test('Navigate to Westlie page', async ({ page }) => {
    await page.goto(BASE);
    await page.fill('#username', 'Westlie');
    await page.fill('#password', '123456789');
    await page.click('#loginBtn');
    await expect(page).toHaveURL(/dashboard\.php/, { timeout: 10000 });

    await page.click('.nav-link[data-page="westlie"]');
    await expect(page).toHaveURL(/page=westlie/);
    await expect(page.locator('.member-header h1')).toContainText('Westlie');
  });

  test('Navigate to Derick page', async ({ page }) => {
    await page.goto(BASE);
    await page.fill('#username', 'Westlie');
    await page.fill('#password', '123456789');
    await page.click('#loginBtn');
    await expect(page).toHaveURL(/dashboard\.php/, { timeout: 10000 });

    await page.click('.nav-link[data-page="derick"]');
    await expect(page).toHaveURL(/page=derick/);
    await expect(page.locator('.member-header h1')).toContainText('Derick');
  });

  test('Navigate to Mharc page', async ({ page }) => {
    await page.goto(BASE);
    await page.fill('#username', 'Westlie');
    await page.fill('#password', '123456789');
    await page.click('#loginBtn');
    await expect(page).toHaveURL(/dashboard\.php/, { timeout: 10000 });

    await page.click('.nav-link[data-page="mharc"]');
    await expect(page).toHaveURL(/page=mharc/);
    await expect(page.locator('.member-header h1')).toContainText('Mharc');
  });

  test('Navigate to Cyra page', async ({ page }) => {
    await page.goto(BASE);
    await page.fill('#username', 'Westlie');
    await page.fill('#password', '123456789');
    await page.click('#loginBtn');
    await expect(page).toHaveURL(/dashboard\.php/, { timeout: 10000 });

    await page.click('.nav-link[data-page="cyra"]');
    await expect(page).toHaveURL(/page=cyra/);
    await expect(page.locator('.member-header h1')).toContainText('Cyra');
  });

  test('Navigate to Eunice page', async ({ page }) => {
    await page.goto(BASE);
    await page.fill('#username', 'Westlie');
    await page.fill('#password', '123456789');
    await page.click('#loginBtn');
    await expect(page).toHaveURL(/dashboard\.php/, { timeout: 10000 });

    await page.click('.nav-link[data-page="eunice"]');
    await expect(page).toHaveURL(/page=eunice/);
    await expect(page.locator('.member-header h1')).toContainText('Eunice');
  });

  // ──────────────────────────────────────────
  //  TEAM CARDS ON HOME PAGE
  // ──────────────────────────────────────────

  test('Team cards on home page link to member pages', async ({ page }) => {
    await page.goto(BASE);
    await page.fill('#username', 'Westlie');
    await page.fill('#password', '123456789');
    await page.click('#loginBtn');
    await expect(page).toHaveURL(/dashboard\.php/, { timeout: 10000 });

    // Click Derick team card
    await page.click('.team-card:has-text("Derick")');
    await expect(page).toHaveURL(/page=derick/);
    await expect(page.locator('.member-header h1')).toContainText('Derick');
  });

  // ──────────────────────────────────────────
  //  LOGOUT
  // ──────────────────────────────────────────

  test('Logout redirects to login page', async ({ page }) => {
    await page.goto(BASE);
    await page.fill('#username', 'Westlie');
    await page.fill('#password', '123456789');
    await page.click('#loginBtn');
    await expect(page).toHaveURL(/dashboard\.php/, { timeout: 10000 });

    await page.click('#logoutBtn');
    await expect(page).toHaveURL(/index\.php/, { timeout: 10000 });
  });

  // ──────────────────────────────────────────
  //  AUTH GUARD — unauthenticated redirect
  // ──────────────────────────────────────────

  test('Dashboard redirects to login when not authenticated', async ({ page }) => {
    await page.goto(BASE + '/dashboard.php');
    await expect(page).toHaveURL(/index\.php/);
  });

  // ──────────────────────────────────────────
  //  PASSWORD TOGGLE
  // ──────────────────────────────────────────

  test('Password toggle shows/hides password', async ({ page }) => {
    await page.goto(BASE);
    const pwInput = page.locator('#password');
    const toggleBtn = page.locator('.toggle-password');

    await expect(pwInput).toHaveAttribute('type', 'password');
    await toggleBtn.click();
    await expect(pwInput).toHaveAttribute('type', 'text');
    await toggleBtn.click();
    await expect(pwInput).toHaveAttribute('type', 'password');
  });
});
