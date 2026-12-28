import { NgZone } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { AppComponent } from './app.component';
import { appConfig } from './app.config';

describe('AppComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: appConfig.providers }));

  async function open(url: string): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('läuft ohne zone.js', () => {
    expect('Zone' in globalThis).toBe(false);
    expect(TestBed.inject(NgZone).constructor.name).toMatch(/Noop/);
  });

  it.each([
    ['/', '/energiebedarf', 'Täglicher Energiebedarf', 'Energiebedarf – MakroCalculator'],
    ['/bmi', '/bmi', 'BMI-Rechner', 'BMI-Rechner – MakroCalculator'],
    ['/verlauf', '/verlauf', 'Gewichtsverlauf', 'Gewichtsverlauf – MakroCalculator'],
    ['/gibt-es-nicht', '/energiebedarf', 'Täglicher Energiebedarf', undefined],
  ])('öffnet unter %s die Seite %s', async (url, target, heading, title) => {
    const element = await open(url);

    expect(TestBed.inject(Router).url).toBe(target);
    expect(element.querySelector('h1')?.textContent).toBe(heading);
    if (title) {
      expect(TestBed.inject(Title).getTitle()).toBe(title);
    }
  });

  it('markiert den aktiven Rechner in der Navigation', async () => {
    const element = await open('/bmi');
    const active = element.querySelector('a[aria-selected="true"]');
    expect(active?.textContent?.trim()).toBe('BMI-Rechner');
  });
});
