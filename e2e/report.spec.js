import {test, expect} from '@playwright/test';

test.beforeEach(async ({page}) => {
  await page.route('https://api.github.com/repos/naveenkumars24112004/civicfix/issues**', route => route.fulfill({json: []}));
});

test('warns about contact details and saves a cleaned local draft', async ({page}) => {
  await page.goto('/');
  await page.getByRole('button', {name: 'Report an issue', exact: true}).click();
  await page.getByRole('textbox', {name: 'Short title'}).fill('Water leaking by station');
  await page.getByRole('textbox', {name: 'What happened?'}).fill('A pipe has leaked for two days. Call me at +91 98765 43210.');
  await page.getByRole('textbox', {name: 'Location or landmark'}).fill('Railway station');
  await page.getByRole('textbox', {name: 'Area'}).fill('North');
  await page.getByRole('button', {name: 'Save local draft'}).click();
  await expect(page.getByRole('status')).toContainText('Please remove personal details');
  await page.getByRole('textbox', {name: 'What happened?'}).fill('A pipe has leaked for two days beside the station entrance.');
  await page.getByRole('button', {name: 'Save local draft'}).click();
  await expect(page.getByRole('heading', {name: 'Water leaking by station'})).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', {name: 'Water leaking by station'})).toBeVisible();
});

test('changing a duplicate report requires a fresh duplicate check', async ({page}) => {
  await page.goto('/');
  await page.getByRole('button', {name: 'Report an issue', exact: true}).click();
  await page.getByRole('textbox', {name: 'Short title'}).fill('Streetlight out near library');
  await page.getByRole('textbox', {name: 'What happened?'}).fill('The lamp is out in front of the library entrance.');
  await page.getByRole('textbox', {name: 'Location or landmark'}).fill('Central Library');
  await page.getByRole('textbox', {name: 'Area'}).fill('Central');
  await page.getByRole('button', {name: 'Save local draft'}).click();
  await expect(page.getByRole('status')).toContainText('Similar report found');
  await page.getByRole('textbox', {name: 'Short title'}).fill('Unsafe crossing near library');
  await page.getByRole('button', {name: 'Save local draft'}).click();
  await expect(page.getByRole('status')).toContainText('Similar report found');
});

test('public board shows shared issues without unrelated issues or pull requests', async ({page}) => {
  await page.unroute('https://api.github.com/repos/naveenkumars24112004/civicfix/issues**');
  await page.route('https://api.github.com/repos/naveenkumars24112004/civicfix/issues**', route => route.fulfill({json: [
    {number: 12, title: '[Community report] Blocked sidewalk', body: 'Debris near the park.', state: 'open', html_url: 'https://github.com/naveenkumars24112004/civicfix/issues/12', created_at: '2027-01-01T00:00:00Z'},
    {number: 13, title: '[Community report] Hidden PR', pull_request: {}, state: 'open'},
    {number: 14, title: 'Dependency update', state: 'open'},
  ]}));
  await page.goto('/');
  await expect(page.getByRole('heading', {name: 'Blocked sidewalk'})).toBeVisible();
  await expect(page.getByRole('heading', {name: 'Hidden PR'})).toHaveCount(0);
  await expect(page.getByRole('heading', {name: 'Dependency update'})).toHaveCount(0);
});
