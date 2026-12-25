import AxeBuilder from '@axe-core/playwright';
import { Page, expect, test as base } from '@playwright/test';

/** Lässt jeden Test fehlschlagen, der Fehler oder Warnungen in der Konsole hinterlässt. */
const test = base.extend<{ consoleGuard: void }>({
  consoleGuard: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on('pageerror', (error) => problems.push(error.message));
      page.on('console', (message) => {
        // GitHub Pages liefert Deep Links mit Status 404 aus; das meldet der Browser selbst.
        const deepLink = message.text().includes('status of 404');
        if (['error', 'warning'].includes(message.type()) && !deepLink) {
          problems.push(message.text());
        }
      });
      await use();
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

const weight = (page: Page) => page.getByLabel('Gewicht');
const height = (page: Page) => page.getByLabel('Größe');
const button = (page: Page, name: string) => page.getByRole('button', { name });
const radio = (page: Page, name: string | RegExp) => page.getByRole('radio', { name });

async function fillStepOne(page: Page): Promise<void> {
  await radio(page, 'männlich').check();
  await radio(page, '19–30').check();
  await weight(page).fill('80,3');
}

async function openResult(page: Page): Promise<void> {
  await page.goto('');
  await fillStepOne(page);
  await button(page, 'Weiter').click();
  await radio(page, /^Leicht aktiv/).check();
  await button(page, 'Ergebnis anzeigen').click();
  await expect(page.getByText('3.243 kcal')).toBeVisible();
}

async function expectAccessible(page: Page): Promise<void> {
  // Laufende Übergänge verfälschen die Kontrastmessung.
  await page.evaluate(() =>
    Promise.all(document.getAnimations().map((animation) => animation.finished.catch(() => null))),
  );
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id, nodes }) => ({ id, html: nodes.map((n) => n.html) }))).toEqual([]);
}

test.describe('Energiebedarf', () => {
  test('berechnet Energiebedarf und Makronährstoffe', async ({ page }) => {
    await openResult(page);

    await expect(page.getByText('Grundumsatz 1.908 kcal × Aktivitätsfaktor 1,7')).toBeVisible();
    await expect(page.getByRole('row', { name: /Kohlenhydrate/ })).toContainText('405 g');
    await expect(page.getByRole('row', { name: /Fett/ })).toContainText('108 g');
    await expect(page.getByRole('row', { name: /Eiweiß/ })).toContainText('162 g');
  });

  test('erklärt fehlende und ungültige Angaben', async ({ page }) => {
    await page.goto('');
    await button(page, 'Weiter').click();
    await expect(page.getByText('Bitte wähle dein Geschlecht aus.')).toBeVisible();
    await expect(page.getByText('Bitte wähle deine Altersgruppe aus.')).toBeVisible();
    await expect(page.getByText('Bitte gib dein Gewicht in kg an.')).toBeVisible();

    await weight(page).fill('-5');
    await expect(page.getByText('Bitte gib eine Zahl ein, z. B. 72,5.')).toBeVisible();
    await weight(page).fill('500');
    await expect(page.getByText('zwischen 20 und 350 kg')).toBeVisible();

    await fillStepOne(page);
    await expect(page.getByText(/^\s*Bitte/)).toHaveCount(0);
  });

  test('lässt sich nur mit der Tastatur bedienen', async ({ page }) => {
    await page.goto('');
    await radio(page, 'weiblich').focus();
    await page.keyboard.press('Space');
    await page.keyboard.press('Tab');
    await page.keyboard.press('ArrowDown');
    await expect(radio(page, '19–30')).toBeChecked();
    await page.keyboard.press('Tab');
    await page.keyboard.type('60');
    await page.keyboard.press('Enter');
    await expect(radio(page, /^Bettruhe/)).toBeVisible();
  });

  test('übernimmt eine nachträgliche Änderung des Geschlechts', async ({ page }) => {
    await openResult(page);
    await button(page, 'Zurück').click();
    // Während der Animation ist noch der Knopf des vorigen Schritts sichtbar.
    await expect(button(page, 'Ergebnis anzeigen')).toBeVisible();
    await expect(button(page, 'Neu berechnen')).toBeHidden();
    await button(page, 'Zurück').click();
    await radio(page, 'weiblich').check();
    await button(page, 'Weiter').click();
    await button(page, 'Ergebnis anzeigen').click();
    await expect(page.getByText('Aktivitätsfaktor 1,6')).toBeVisible();
    await expect(page.getByText('2.682 kcal')).toBeVisible();
  });

  test('startet mit "Neu berechnen" wirklich von vorn', async ({ page }) => {
    await openResult(page);
    await button(page, 'Neu berechnen').click();
    await expect(weight(page)).toHaveValue('');
    await expect(page.getByRole('radio', { checked: true })).toHaveCount(0);
    await expect(page.getByText(/^\s*Bitte/)).toHaveCount(0);

    await fillStepOne(page);
    await button(page, 'Weiter').click();
    await expect(radio(page, /^Bettruhe/)).toBeVisible();
  });
});

test.describe('BMI-Rechner', () => {
  test('berechnet den BMI und ordnet ihn ein', async ({ page }) => {
    await page.goto('');
    await page.getByRole('tab', { name: 'BMI-Rechner' }).click();
    await expect(page).toHaveURL(/\/bmi$/);
    await expect(page).toHaveTitle('BMI-Rechner – MakroCalculator');

    await height(page).fill('180');
    await weight(page).fill('80');
    const result = page.getByRole('region', { name: 'Dein Ergebnis' });
    await expect(result).toContainText('24,7');
    await expect(result).toContainText('Normalgewicht');
    await expect(result).toContainText('60,0 – 80,6 kg');

    await weight(page).fill('100');
    await expect(result).toContainText('30,9');
    await expect(result).toContainText('Adipositas Grad I');

    await button(page, 'Zurücksetzen').click();
    await expect(result).toHaveCount(0);
    await expect(weight(page)).toHaveValue('');
  });

  test('übernimmt das Gewicht aus dem Energierechner', async ({ page }) => {
    await page.goto('');
    await weight(page).fill('80,3');
    await page.getByRole('tab', { name: 'BMI-Rechner' }).click();
    await expect(weight(page)).toHaveValue('80,3');
  });

  test('ist direkt verlinkbar und unterstützt den Zurück-Knopf', async ({ page }) => {
    await page.goto('bmi');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('BMI-Rechner');
    await page.getByRole('tab', { name: 'Energiebedarf' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Täglicher Energiebedarf');
    await page.goBack();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('BMI-Rechner');
  });
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`erfüllt die axe-Regeln (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('');
    await button(page, 'Weiter').click();
    await expect(page.getByText('Bitte wähle dein Geschlecht aus.')).toBeVisible();
    await expectAccessible(page);
    await fillStepOne(page);
    await button(page, 'Weiter').click();
    await radio(page, /^Leicht aktiv/).check();
    await expectAccessible(page);
    await button(page, 'Ergebnis anzeigen').click();
    await expect(page.getByText('3.243 kcal')).toBeVisible();
    await expectAccessible(page);
    await page.getByRole('tab', { name: 'BMI-Rechner' }).click();
    await height(page).fill('180');
    await expect(page.getByText('24,8')).toBeVisible();
    await expectAccessible(page);
  });
}

test('passt ohne seitliches Scrollen auf 320 px Breite', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  const overflow = () =>
    page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
  await openResult(page);
  expect(await overflow()).toBe(0);
  // Der Stepper schneidet Überstehendes ab, daher zusätzlich die Tabelle selbst prüfen.
  const [table, card] = await Promise.all([
    page.getByRole('table').boundingBox(),
    page.getByRole('region', { name: 'Täglicher Energiebedarf' }).boundingBox(),
  ]);
  expect(table?.width).toBe(card?.width);
  await page.getByRole('tab', { name: 'BMI-Rechner' }).click();
  await height(page).fill('180');
  await expect(page.getByText('Dein BMI')).toBeVisible();
  expect(await overflow()).toBe(0);
});

test('funktioniert offline und lädt nichts von fremden Servern', async ({ page, context }) => {
  const foreign: string[] = [];
  context.on('request', (request) => {
    if (new URL(request.url()).hostname !== 'localhost') {
      foreign.push(request.url());
    }
  });
  await page.goto('');
  // Der Service Worker meldet sich an, sobald die App stabil ist, und füllt dann seinen Cache.
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await expect
    .poll(() =>
      page.evaluate(async () => {
        const names = (await caches.keys()).filter((name) => name.endsWith(':cache'));
        const sizes = await Promise.all(
          names.map(async (name) => (await (await caches.open(name)).keys()).length),
        );
        return sizes.reduce((sum, size) => sum + size, 0);
      }),
    )
    .toBeGreaterThan(20);
  await page.reload();
  await expect
    .poll(() => page.evaluate(() => navigator.serviceWorker.controller !== null))
    .toBe(true);

  await context.setOffline(true);
  await page.goto('bmi');
  await height(page).fill('180');
  await weight(page).fill('80');
  await expect(page.getByText('24,7')).toBeVisible();
  expect(await page.evaluate(() => document.fonts.check('16px Roboto'))).toBe(true);
  expect(foreign).toEqual([]);
});
