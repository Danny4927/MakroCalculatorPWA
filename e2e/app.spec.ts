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

const weight = (page: Page) => page.getByRole('textbox', { name: 'Gewicht' });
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

test.describe('Ziel und Makros', () => {
  test('passt Energie und Makros an und merkt sich alles', async ({ page }) => {
    await openResult(page);
    await radio(page, 'Abnehmen').click();
    await expect(page.getByText('2.756 kcal')).toBeVisible();
    await expect(page.getByText('Energiebedarf 3.243 kcal − 15 %')).toBeVisible();

    await page.getByRole('combobox', { name: 'Verteilung' }).click();
    await page.getByRole('option', { name: 'Eiweiß nach Gewicht' }).click();
    await page.getByLabel('Eiweiß pro kg').fill('2');
    await expect(page.getByRole('row', { name: /Eiweiß/ })).toContainText('161 g');

    await page.reload();
    await expect(page.getByText('2.756 kcal')).toBeVisible();
    await expect(page.getByRole('row', { name: /Eiweiß/ })).toContainText('161 g');
  });

  test('sperrt Abnehmen für Minderjährige', async ({ page }) => {
    await page.goto('');
    await fillStepOne(page);
    await radio(page, '10–18').check();
    await button(page, 'Weiter').click();
    await radio(page, /^Leicht aktiv/).check();
    await button(page, 'Ergebnis anzeigen').click();
    await expect(radio(page, 'Abnehmen')).toBeDisabled();
    await expect(page.getByText('nur mit ärztlicher Begleitung')).toBeVisible();
  });
});

/** Einträge für die letzten Tage, der letzte ist von heute. */
async function seedHistory(page: Page, weights: number[]): Promise<void> {
  await page.addInitScript((values) => {
    if (localStorage.getItem('makro.history')) {
      return;
    }
    const entries = values.map((weight, index) => {
      const date = new Date();
      date.setHours(12);
      date.setDate(date.getDate() - (values.length - 1 - index));
      return { date: date.toLocaleDateString('sv-SE'), weight };
    });
    localStorage.setItem('makro.history', JSON.stringify(entries));
  }, weights);
}

const falling = Array.from(
  { length: 60 },
  (_, index) => Math.round((82 - index * 0.05 + Math.sin(index * 2.3) * 0.6) * 10) / 10,
);

test.describe('Gewichtsverlauf', () => {
  test('speichert ein Gewicht und nutzt es in beiden Rechnern', async ({ page }) => {
    await page.goto('verlauf');
    await button(page, 'Speichern').click();
    await expect(page.getByText('Bitte gib dein Gewicht in kg an.')).toBeVisible();
    await weight(page).fill('72,5');
    await button(page, 'Speichern').click();
    await expect(page.getByRole('row', { name: /72,5 kg/ })).toBeVisible();
    await expect(weight(page)).toHaveValue('');
    await expect(page.getByText(/^\s*Bitte/)).toHaveCount(0);

    await page.reload();
    await expect(page.getByRole('row', { name: /72,5 kg/ })).toBeVisible();
    await page.getByRole('tab', { name: 'BMI-Rechner' }).click();
    await expect(weight(page)).toHaveValue('72,5');
  });

  test('schaltet den 7-Tage-Durchschnitt um', async ({ page }) => {
    await seedHistory(page, [80, 80, 80, 80, 80, 80, 87]);
    await page.goto('verlauf');
    const current = page.getByRole('definition').first();
    await expect(current).toHaveText('81,0 kg');
    await page.getByRole('switch', { name: '7-Tage-Durchschnitt' }).click();
    await expect(current).toHaveText('87,0 kg');
  });

  test('zeigt Werte im Diagramm per Tastatur und Zeiger', async ({ page }) => {
    await seedHistory(page, [80, 81, 82]);
    await page.goto('verlauf');
    const chart = page.getByRole('application', { name: /Gewichtsverlauf/ });
    await chart.focus();
    await expect(page.locator('.tooltip')).toContainText('82,0 kg');
    await page.keyboard.press('Home');
    await expect(page.locator('.tooltip')).toContainText('80,0 kg');
    await page.keyboard.press('Escape');
    await expect(page.locator('.tooltip')).toHaveCount(0);
    await chart.hover();
    await expect(page.locator('.tooltip')).toContainText('81,0 kg');
  });

  test('löscht mit Rückgängig', async ({ page }) => {
    await seedHistory(page, [80, 81]);
    await page.goto('verlauf');
    await page
      .getByRole('button', { name: /^Eintrag vom/ })
      .first()
      .click();
    await expect(page.getByRole('row', { name: /81,0 kg/ })).toHaveCount(0);
    await button(page, 'Rückgängig').click();
    await expect(page.getByRole('row', { name: /81,0 kg/ })).toBeVisible();
  });

  test('speichert mehrere Messungen am selben Tag', async ({ page }) => {
    await page.goto('verlauf');
    const chart = page.getByRole('application', { name: /Gewichtsverlauf/ });
    for (const [time, kg] of [
      ['07:30', '80'],
      ['21:00', '81,5'],
    ]) {
      await page.getByLabel('Uhrzeit').fill(time);
      await weight(page).fill(kg);
      await button(page, 'Speichern').click();
      await expect(page.getByRole('row', { name: new RegExp(time) })).toBeVisible();
    }
    await chart.focus();
    await expect(page.locator('.tooltip')).toContainText('21:00');
    await page.keyboard.press('Home');
    await expect(page.locator('.tooltip')).toContainText('07:30');

    await page.getByRole('button', { name: /21:00 Uhr, löschen$/ }).click();
    await expect(page.getByRole('row', { name: /81,5 kg/ })).toHaveCount(0);
    await expect(page.getByRole('row', { name: /07:30.*80,0 kg/ })).toBeVisible();
  });

  test('importiert einen Export aus Renpho Health', async ({ page }) => {
    await page.goto('verlauf');
    const csv = [
      'Messdatum,Gewicht(kg),BMI,Bemerkungen',
      '"14. August 2026 21:10:00",76.4,24.1,--',
      '"14. August 2026 07:30:40",75.6,23.9,--',
      '"13. August 2026 07:15:10",75.9,24.0,--',
    ].join('\n');
    await page
      .locator('input[type=file]')
      .setInputFiles({ name: 'renpho.csv', mimeType: 'text/csv', buffer: Buffer.from(csv) });
    await expect(page.getByText('3 Einträge importiert.')).toBeVisible();
    await page.getByRole('radio', { name: 'Alle' }).click();
    await expect(page.getByRole('row', { name: /Aug/ })).toHaveCount(3);
  });

  test('exportiert und importiert den Verlauf', async ({ page }) => {
    await seedHistory(page, [80, 81.5]);
    await page.goto('verlauf');
    const download = page.waitForEvent('download');
    await button(page, 'Als CSV exportieren').click();
    const file = await download;
    expect(file.suggestedFilename()).toMatch(/^gewichtsverlauf-\d{4}-\d{2}-\d{2}\.csv$/);
    const path = await file.path();

    for (let left = 2; left > 0; left--) {
      await page
        .getByRole('button', { name: /^Eintrag vom/ })
        .first()
        .click();
    }
    await expect(page.getByText('Trage dein Gewicht ein')).toBeVisible();
    await page.locator('input[type=file]').setInputFiles(path);
    await expect(page.getByText('2 Einträge importiert.')).toBeVisible();
    await expect(page.getByRole('row', { name: /81,5 kg/ })).toBeVisible();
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
    await page.getByRole('tab', { name: 'Verlauf' }).click();
    await expect(page.getByText('Trage dein Gewicht ein')).toBeVisible();
    await expectAccessible(page);
  });
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`erfüllt die axe-Regeln im Verlauf (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await seedHistory(page, falling);
    await page.goto('verlauf');
    await page.getByRole('application', { name: /Gewichtsverlauf/ }).focus();
    await expect(page.locator('.tooltip')).toBeVisible();
    await expectAccessible(page);
  });
}

test('passt ohne seitliches Scrollen auf 320 px Breite', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  const overflow = () =>
    page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
  await seedHistory(page, falling);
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
  await page.getByRole('tab', { name: 'Verlauf' }).click();
  await expect(page.getByRole('application', { name: /Gewichtsverlauf/ })).toBeVisible();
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
