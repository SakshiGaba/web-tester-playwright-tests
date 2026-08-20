import { test, expect } from '@playwright/test';

test('EPAM Services -> Explore Our Client Work shows Client Work page text', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  // Open Services from the header menu
  await page.getByRole('link', { name: 'Services' }).hover();

  // Click the "Explore Our Client Work" link
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  // Verify "Client Work" text is visible
  await expect(page.getByText('Client Work')).toBeVisible();
});
