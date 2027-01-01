import {test,expect} from '@playwright/test';

test('keyboard users can skip to content and identify the current view',async({page})=>{
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link',{name:'Skip to content'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
  await page.getByRole('button',{name:'Review desk'}).click();
  await expect(page.getByRole('button',{name:'Review desk'})).toHaveAttribute('aria-current','page');
  await expect(page.getByRole('heading',{name:'Keep reports moving.'})).toBeFocused();
  await expect(page.getByRole('combobox',{name:'Status for Streetlight out near library'})).toBeVisible();
});
