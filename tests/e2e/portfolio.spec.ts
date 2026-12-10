import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures';

test('loads the production page and all visible images under the Pages base path', async ({
  page,
  request,
}) => {
  await page.goto('./');
  await expect(page).toHaveTitle(/Khalil Jackson/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    /Khalil/i
  );
  const profile = page.getByRole('region', { name: 'About me' });
  await expect(
    profile.getByRole('img', { name: /Khalil Jackson/ })
  ).toBeVisible();
  await expect(profile).toContainText('Kennesaw State University');
  await expect(profile.getByRole('listitem')).toHaveCount(3);
  const menu = page.getByRole('navigation', { name: 'Main navigation' });
  const menuBounds = await menu.boundingBox();
  const profileBounds = await profile.boundingBox();
  expect(profileBounds!.y).toBeGreaterThan(menuBounds!.y + menuBounds!.height);
  async function checkImages() {
    for (const image of await page.locator('img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate(
            (element: HTMLImageElement) =>
              element.complete && element.naturalWidth > 0
          )
        )
        .toBe(true);
      await expect(image).toHaveAttribute('src', /^\/Web-Dev-Project\//);
    }
  }
  await checkImages();
  await page.getByRole('link', { name: 'Projects', exact: true }).click();
  const choices = page
    .getByRole('group', { name: 'Projects', exact: true })
    .getByRole('button');
  await expect(choices).toHaveCount(4);
  for (const choice of await choices.all()) {
    await choice.click();
    await checkImages();
  }
  await page.goto('./#Experience');
  await expect(page.locator('.field-photo')).toHaveCount(9);
  await checkImages();
  const favicon = await request.get('favicon.svg');
  expect(favicon.ok()).toBe(true);
  expect(favicon.headers()['content-type']).toContain('image/svg+xml');
});

test('supports skip-link keyboard navigation and section anchors', async ({
  page,
}) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to content' })
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  const projects = page.getByRole('link', { name: 'Projects', exact: true });
  const experience = page.getByRole('link', {
    name: 'Work & Experience',
    exact: true,
  });
  await experience.focus();
  await page.keyboard.press('ArrowDown');
  await expect(projects).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#Experience$/);
  await expect(page.locator('main')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(experience).toBeFocused();
  await projects.click();
  await expect(page).toHaveURL(/#Projects$/);
  await page.goBack();
  await expect(projects).toBeVisible();
  await page.getByRole('link', { name: 'Get in Touch', exact: true }).click();
  await expect(
    page.getByRole('link', { name: 'Jacksonkhalil05@gmail.com' })
  ).toHaveAttribute('href', 'mailto:Jacksonkhalil05@gmail.com');
});

test('remembers light and dark selections after reload', async ({ page }) => {
  await page.goto('./');
  for (const mode of ['dark', 'light']) {
    await page
      .getByRole('button', { name: 'Switch to ' + mode + ' mode' })
      .click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', mode);
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', mode);
    await expect(
      page.getByRole('button', {
        name: 'Switch to ' + (mode === 'dark' ? 'light' : 'dark') + ' mode',
      })
    ).toBeVisible();
  }
});

test('follows system preference and restores a saved override on a new visit', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('./');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await expect(
    page.getByRole('button', { name: 'Switch to light mode' })
  ).toBeVisible();
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.emulateMedia({ colorScheme: 'light' });
  // Live media-event policy is checked with React act() in the unit suite.
  // Reload checks saved preference against the new system setting after React mounts.
  await page.reload();
  await expect(
    page.getByRole('button', { name: 'Switch to light mode' })
  ).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('works when local storage is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new Error('Storage blocked');
    };
    Storage.prototype.setItem = () => {
      throw new Error('Storage blocked');
    };
  });
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('switches real GymTracker screens with mouse and keyboard and opens the original', async ({
  page,
}) => {
  await page.goto('./');
  await page.getByRole('link', { name: 'Projects', exact: true }).click();
  await page
    .getByRole('button', { name: /^GymTracker iOS & Android apps$/ })
    .click();
  const editions = page.getByRole('group', { name: 'GymTracker editions' });
  const code = page.getByRole('link', { name: 'View code' });
  const ios = editions.getByRole('button', { name: 'iOS', exact: true });
  await expect(ios).toHaveAttribute('aria-pressed', 'true');

  const android = editions.getByRole('button', {
    name: 'Android',
    exact: true,
  });
  await android.click();
  await expect(android).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByAltText(/green launcher icon/)).toBeVisible();
  await expect(code).toHaveAttribute(
    'href',
    'https://github.com/KHALIL-P-JACKSON/Gym-app-andriod'
  );

  const gf = editions.getByRole('button', { name: 'GF Edition', exact: true });
  await gf.focus();
  await page.keyboard.press('Enter');
  await expect(gf).toBeFocused();
  await expect(gf).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByAltText(/pink Android launcher icon/)).toBeVisible();
  await expect(page.getByText(/Record a GPS route/)).toBeVisible();
  await expect(code).toHaveAttribute(
    'href',
    'https://github.com/KHALIL-P-JACKSON/Gym-app-andriod/tree/MyLove'
  );

  await ios.click();
  await expect(code).toHaveAttribute(
    'href',
    'https://github.com/KHALIL-P-JACKSON/Gym-App'
  );
  const group = page.getByRole('group', { name: 'GymTracker screenshots' });
  await expect(group.getByRole('button')).toHaveCount(3);
  await expect(
    group.getByRole('button', { name: 'Home', exact: true })
  ).toHaveAttribute('aria-pressed', 'true');
  for (const label of ['Home', 'Workout', 'Plan']) {
    await group.getByRole('button', { name: label, exact: true }).click();
    await expect(group.locator('[aria-pressed="true"]')).toHaveText(label);
    const screenshot = page.locator('#gymtracker-screen-preview');
    await expect(screenshot).toHaveAttribute('alt', new RegExp(label));
    await expect(screenshot).toHaveAttribute(
      'src',
      '/Web-Dev-Project/projects/gymtracker-' + label.toLowerCase() + '.jpg'
    );
    await expect
      .poll(() =>
        screenshot.evaluate(
          (image: HTMLImageElement) =>
            image.complete &&
            image.naturalWidth === 588 &&
            image.naturalHeight === 1280
        )
      )
      .toBe(true);
  }
  await group.getByRole('button', { name: 'Home', exact: true }).focus();
  await page.keyboard.press('Tab');
  await expect(
    group.getByRole('button', { name: 'Workout', exact: true })
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(
    group.getByRole('button', { name: 'Workout', exact: true })
  ).toHaveAttribute('aria-pressed', 'true');
  const popupPromise = page.waitForEvent('popup');
  await page
    .getByRole('link', {
      name: 'View full-size GymTracker Workout screenshot (opens in a new tab)',
    })
    .click();
  const popup = await popupPromise;
  await expect(popup).toHaveURL(/\/projects\/gymtracker-workout\.jpg$/);
});

test('opens original field photos and resume without broken paths', async ({
  page,
  request,
}) => {
  await page.goto('./');
  await page.getByRole('link', { name: 'Work & Experience' }).click();
  const links = page.locator('.field-photo-link, .resume-preview');
  await expect(links).toHaveCount(10);
  for (const link of await links.all()) {
    const href = await link.getAttribute('href');
    expect(href).toMatch(/^\/Web-Dev-Project\//);
    const response = await request.get(href!);
    expect(response.ok(), href!).toBe(true);
    expect(response.headers()['content-type']).toMatch(
      href!.endsWith('.pdf') ? /^application\/pdf/ : /^image\//
    );
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
  }
});

test('keeps controls and screenshots inside the viewport', async ({
  page,
}, testInfo) => {
  await page.goto('./');
  const widths =
    testInfo.project.name === 'mobile-safari'
      ? [320, 375]
      : [320, 375, 768, 1024, 1440];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
      )
      .toBe(true);
    for (const [screen, selector] of [
      ['Home', '.main-menu'],
      ['Experience', '.field-photo-grid'],
      ['Projects', '.app-screen-preview'],
    ]) {
      await page.goto('./#' + screen);
      if (screen === 'Projects')
        await page
          .getByRole('button', { name: /^GymTracker iOS & Android apps$/ })
          .click();
      const element = page.locator(selector).first();
      await element.scrollIntoViewIfNeeded();
      const bounds = await element.boundingBox();
      expect(bounds).not.toBeNull();
      expect(bounds!.x).toBeGreaterThanOrEqual(0);
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width + 1);
    }
    const screenshot = await page.locator('.phone-screenshot').boundingBox();
    expect(screenshot).not.toBeNull();
    expect(screenshot!.width / screenshot!.height).toBeCloseTo(588 / 1280, 2);
  }
});

test('preserves scrolling keys outside the homepage menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await page.goto('./');
  const profile = page.getByRole('region', { name: 'About me' });
  await profile.waitFor();
  const initialScroll = await page.evaluate(() => {
    window.scrollTo(0, 100);
    return window.scrollY;
  });

  await page.keyboard.press('ArrowDown');

  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(initialScroll);
  await expect(
    page.getByRole('link', { name: 'Work & Experience', exact: true })
  ).not.toBeFocused();
});

test('reads the latest hash when the app starts listening for navigation', async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.addEventListener = new Proxy(window.addEventListener, {
      apply(addEventListener, receiver, args) {
        if (args[0] === 'hashchange') {
          // Simulate a hash change just before React can receive its event.
          window.history.replaceState(null, '', '#Experience');
        }
        return Reflect.apply(addEventListener, receiver, args);
      },
    });
  });
  await page.goto('./');
  await expect(page).toHaveURL(/#Experience$/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Work & Experience' })
  ).toBeVisible();
});

test('opens the experience screen from the legacy About link', async ({
  page,
}) => {
  await page.goto('./#About');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Work & Experience' })
  ).toBeVisible();
});

for (const mode of ['light', 'dark'] as const) {
  test(
    'has no automated WCAG A/AA violations in ' + mode + ' mode',
    async ({ page }) => {
      await page.goto('./');
      if (mode === 'dark')
        await page.getByRole('button', { name: 'Switch to dark mode' }).click();
      for (const screen of ['Home', 'Projects', 'Experience', 'Contact']) {
        await page.goto('./#' + screen);
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze();
        expect(results.violations).toEqual([]);
      }
    }
  );
}
