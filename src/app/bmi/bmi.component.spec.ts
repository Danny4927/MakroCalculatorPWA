import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';
import { LOCALE_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { MatFormFieldHarness } from '@angular/material/form-field/testing';
import { MatInputHarness } from '@angular/material/input/testing';
import { BmiComponent } from './bmi.component';

registerLocaleData(localeDe);

describe('BmiComponent', () => {
  let fixture: ComponentFixture<BmiComponent>;
  let element: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [{ provide: LOCALE_ID, useValue: 'de-DE' }] });
    fixture = TestBed.createComponent(BmiComponent);
    element = fixture.nativeElement;
  });

  async function enter(height: string, weight: string): Promise<void> {
    const loader = TestbedHarnessEnvironment.loader(fixture);
    const [heightInput, weightInput] = await loader.getAllHarnesses(MatInputHarness);
    await heightInput.setValue(height);
    await weightInput.setValue(weight);
    await weightInput.blur();
  }

  it('zeigt BMI, Kategorie und Normalgewicht', async () => {
    await enter('180', '80');

    const card = element.querySelector('.result-card')?.textContent;
    expect(card).toContain('24,7');
    expect(card).toContain('Normalgewicht');
    expect(card).toContain('60,0');
    expect(card).toContain('80,6');
    expect(element.querySelector('tr.current')?.textContent).toContain('18,5 – 24,9');
  });

  it('hält den Marker auch bei Extremwerten auf der Skala', async () => {
    await enter('100', '350');
    expect(element.querySelector<HTMLElement>('.marker')?.style.left).toBe('100%');
    await enter('250', '20');
    expect(element.querySelector<HTMLElement>('.marker')?.style.left).toBe('0%');
  });

  it('erklärt ungültige Eingaben und zeigt dann kein Ergebnis', async () => {
    await enter('1,80', '80');

    const field = await TestbedHarnessEnvironment.loader(fixture).getHarness(MatFormFieldHarness);
    expect(await field.getTextErrors()).toEqual([
      'Bitte gib einen Wert zwischen 100 und 250 cm ein.',
    ]);
    expect(element.querySelector('.result-card')).toBeNull();
  });

  it('leert beim Zurücksetzen die Felder, ohne Fehler anzuzeigen', async () => {
    await enter('180', '80');
    element.querySelector<HTMLButtonElement>('button')?.click();
    await fixture.whenStable();

    expect([...element.querySelectorAll('input')].map((input) => input.value)).toEqual(['', '']);
    expect(element.querySelector('.result-card')).toBeNull();
    expect(element.querySelector('mat-error')).toBeNull();
  });
});
