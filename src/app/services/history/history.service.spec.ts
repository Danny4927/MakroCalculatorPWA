import { TestBed } from '@angular/core/testing';
import { ProfileService } from '../profile/profile.service';
import { StorageService } from '../storage/storage.service';
import { HistoryService } from './history.service';

const KEY = 'makro.history';
const january = (day: number, weight: number) => ({ date: `2026-01-0${day}`, weight });

describe('HistoryService', () => {
  const weight = () => TestBed.inject(ProfileService).profile().weight;

  afterEach(() => vi.restoreAllMocks());

  it('speichert Einträge und liest sie wieder', () => {
    TestBed.inject(HistoryService).add(january(1, 80));
    TestBed.tick();
    TestBed.resetTestingModule();

    expect(TestBed.inject(HistoryService).entries()).toEqual([january(1, 80)]);
    expect(weight()).toBe('80');
  });

  it('übernimmt nur den neuesten Eintrag ins Profil', () => {
    const history = TestBed.inject(HistoryService);
    history.add(january(3, 79.5));
    expect(weight()).toBe('79,5');
    history.add(january(1, 82));
    expect(weight()).toBe('79,5');
    history.remove(january(3, 79.5));
    expect(weight()).toBe('82');
  });

  it('behält mehrere Messungen am Tag und löscht sie einzeln', () => {
    const history = TestBed.inject(HistoryService);
    const morning = { ...january(1, 80), time: '07:30' };
    const evening = { ...january(1, 81.2), time: '21:00' };
    history.add(evening, morning);
    expect(history.entries()).toEqual([morning, evening]);
    expect(weight()).toBe('81,2');
    history.remove(evening);
    expect(history.entries()).toEqual([morning]);
    expect(weight()).toBe('80');
  });

  it('behält das Gewicht, wenn nur die Uhrzeit unlesbar ist', () => {
    localStorage.setItem(KEY, JSON.stringify([{ ...january(1, 80), time: '25:00' }]));
    expect(TestBed.inject(HistoryService).entries()).toEqual([january(1, 80)]);
  });

  it('verwirft beschädigte Einträge, behält aber den Rest', () => {
    localStorage.setItem(
      KEY,
      JSON.stringify([january(2, 80), null, { date: 'x', weight: 1 }, january(1, 9999)]),
    );
    expect(TestBed.inject(HistoryService).entries()).toEqual([january(2, 80)]);
  });

  it('startet bei unlesbaren Daten leer und überschreibt sie nicht', () => {
    localStorage.setItem(KEY, '{kaputt');
    expect(TestBed.inject(HistoryService).entries()).toEqual([]);
    TestBed.tick();
    expect(localStorage.getItem(KEY)).toBe('{kaputt');
  });

  it('übernimmt Änderungen aus einem anderen Tab', () => {
    const history = TestBed.inject(HistoryService);
    localStorage.setItem(KEY, JSON.stringify([january(1, 80)]));
    window.dispatchEvent(new StorageEvent('storage', { key: KEY }));
    expect(history.entries()).toEqual([january(1, 80)]);
  });

  it('meldet, wenn der Browser das Speichern verweigert', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('voll', 'QuotaExceededError');
    });
    TestBed.inject(HistoryService).add(january(1, 80));
    TestBed.tick();
    expect(TestBed.inject(StorageService).writeFailed()).toBe(true);
  });
});
