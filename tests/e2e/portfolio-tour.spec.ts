import { expect, test } from './fixtures';

test('offers an optional keyboard-friendly tour of Projects and Contact', async ({
  page,
}) => {
  await page.goto('./');
  const tour = page.getByRole('region', { name: 'Portfolio tour' });
  const play = tour.getByRole('button', { name: 'Play walkthrough' });
  await expect(tour.locator('.tour-sprite')).toHaveCount(0);
  await play.focus();
  await page.keyboard.press('Enter');
  const projects = tour.getByRole('button', { name: 'Walk to Projects' });
  await expect(projects).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#Projects$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Select a project'
  );
  await expect(tour.getByRole('status')).toContainText('2/3 · Projects');
  const contact = tour.getByRole('button', { name: 'Walk to Contact' });
  await expect(contact).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#Contact$/);
  await expect(tour.getByRole('status')).toContainText('3/3 · Contact');
  await expect(tour.locator('.tour-sprite--wave')).toBeVisible();
  await tour.getByRole('button', { name: 'Finish tour' }).click();
  await expect(tour).toHaveCount(0);
  await expect(page.locator('main')).toBeFocused();
});

test('ends the tour when someone uses a normal menu link', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Play walkthrough' }).click();
  await page.getByRole('link', { name: 'Work & Experience' }).click();
  await expect(page).toHaveURL(/#Experience$/);
  await expect(
    page.getByRole('region', { name: 'Portfolio tour' })
  ).toHaveCount(0);
  await expect(page.locator('main')).toBeFocused();
});

test('walks only when motion is enabled and cancels a walk on stop', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T00:01:00Z'));
  await page.goto('./');
  await page.getByRole('button', { name: 'Play walkthrough' }).click();
  await page.getByRole('button', { name: 'Walk to Projects' }).click();
  await expect(page.locator('.tour-traveler--walking')).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Walk to Projects' })
  ).toBeDisabled();
  await page.getByRole('button', { name: 'Stop tour' }).click();
  // Advance the original walk timer to make sure no late navigation occurs.
  await page.clock.fastForward(1000);
  await expect(page).not.toHaveURL(/#Projects$/);
  await expect(
    page.getByRole('button', { name: 'Play walkthrough' })
  ).toBeFocused();
  await page.getByRole('button', { name: 'Play walkthrough' }).click();
  await page.getByRole('button', { name: 'Walk to Projects' }).click();
  await page.clock.fastForward(720);
  await expect(page).toHaveURL(/#Projects$/);
  await expect(page.getByRole('status')).toContainText('2/3 · Projects');
});
