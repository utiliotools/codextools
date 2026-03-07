import { test, expect } from '@playwright/test';

test('calculadora rentabilidad muestra resultado', async ({ page }) => {
  await page.goto('/utilidades/calculadora-rentabilidad-alquiler');
  await expect(page.locator('#resultado')).toContainText('Rentabilidad bruta');
});
