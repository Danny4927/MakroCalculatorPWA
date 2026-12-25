import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';
import { LOCALE_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatInputHarness } from '@angular/material/input/testing';
import { MatRadioButtonHarness } from '@angular/material/radio/testing';
import { MatStepperHarness } from '@angular/material/stepper/testing';
import { EnergyComponent } from './energy.component';

registerLocaleData(localeDe);

describe('EnergyComponent', () => {
  let fixture: ComponentFixture<EnergyComponent>;
  let loader: HarnessLoader;
  let element: HTMLElement;

  beforeEach(() => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
    TestBed.configureTestingModule({ providers: [{ provide: LOCALE_ID, useValue: 'de-DE' }] });
    fixture = TestBed.createComponent(EnergyComponent);
    loader = TestbedHarnessEnvironment.loader(fixture);
    element = fixture.nativeElement;
    document.body.append(element);
  });

  afterEach(() => vi.restoreAllMocks());

  const click = async (text: string) =>
    (await loader.getHarness(MatButtonHarness.with({ text }))).click();
  const choose = async (label: string | RegExp) =>
    (await loader.getHarness(MatRadioButtonHarness.with({ label }))).check();
  const enterWeight = async (value: string) => {
    const input = await loader.getHarness(MatInputHarness);
    await input.setValue(value);
    await input.blur();
  };
  const activeStep = async () => {
    const stepper = await loader.getHarness(MatStepperHarness);
    const [step] = await stepper.getSteps({ selected: true });
    return step.getLabel();
  };

  it('führt von den Eingaben bis zum Ergebnis', async () => {
    await choose('männlich');
    await choose('19–30');
    await enterWeight('80,3');
    expect(element.querySelector('.live-result')?.textContent).toContain('1.908 kcal');

    await click('Weiter');
    expect(await activeStep()).toBe('Aktivität');
    await choose(/^Leicht aktiv/);
    await click('Ergebnis anzeigen');

    expect(await activeStep()).toBe('Ergebnis');
    const result = element.querySelector('app-result')?.textContent;
    expect(result).toContain('3.243 kcal');
    expect(result).toContain('405 g');
    expect(result).toContain('108 g');
    expect(result).toContain('162 g');
  });

  it('zeigt fehlende Angaben an und fokussiert das erste Feld', async () => {
    await click('Weiter');

    expect(await activeStep()).toBe('Grundumsatz');
    expect(element.textContent).toContain('Bitte wähle dein Geschlecht aus.');
    expect(element.textContent).toContain('Bitte wähle deine Altersgruppe aus.');
    expect(element.textContent).toContain('Bitte gib dein Gewicht in kg an.');
    expect(document.activeElement?.closest('[data-field]')?.getAttribute('data-field')).toBe(
      'gender',
    );
  });

  it('verlangt ein Aktivitätslevel', async () => {
    await choose('weiblich');
    await choose('31–60');
    await enterWeight('60');
    await click('Weiter');
    await click('Ergebnis anzeigen');

    expect(await activeStep()).toBe('Aktivität');
    expect(element.textContent).toContain('Bitte wähle dein Aktivitätslevel aus.');
  });

  it('beginnt mit "Neu berechnen" leer und ohne Fehlermeldungen', async () => {
    await choose('weiblich');
    await choose('über 60');
    await enterWeight('60');
    await click('Weiter');
    await choose(/^Sehr aktiv/);
    await click('Ergebnis anzeigen');
    await click('Neu berechnen');

    expect(await activeStep()).toBe('Grundumsatz');
    expect(element.querySelector('input:checked')).toBeNull();
    expect(await (await loader.getHarness(MatInputHarness)).getValue()).toBe('');
    expect(element.textContent).not.toContain('Bitte');
  });
});
