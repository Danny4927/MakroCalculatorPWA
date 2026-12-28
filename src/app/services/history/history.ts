/** Reine Funktionen für den Gewichtsverlauf, ohne Angular-Abhängigkeit. */
import { WEIGHT_RANGE, formatDecimal, parseInRange } from '../../shared/decimal';

export interface WeightEntry {
  /** Lokales Datum als JJJJ-MM-TT, höchstens ein Eintrag pro Tag */
  readonly date: string;
  /** Gewicht in kg */
  readonly weight: number;
}

/** Fortlaufende Tagesnummer. Rechnet in UTC, damit die Zeitumstellung keine Rolle spielt. */
export function toDay(date: string): number {
  return Date.parse(`${date}T00:00:00Z`) / 86_400_000;
}

export function fromDay(day: number): string {
  return new Date(day * 86_400_000).toISOString().slice(0, 10);
}

/** Heutiges Datum in der Zeitzone des Geräts */
export function today(now = new Date()): string {
  return fromDay(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);
}

export function isValidDate(date: string): boolean {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    !Number.isNaN(toDay(date)) &&
    fromDay(toDay(date)) === date &&
    date >= '1900-01-01'
  );
}

/** Fügt Einträge ein, sortiert nach Datum. Bei gleichem Datum gewinnt der neue Eintrag. */
export function mergeEntries(
  existing: readonly WeightEntry[],
  added: readonly WeightEntry[],
): WeightEntry[] {
  const byDate = new Map([...existing, ...added].map((entry) => [entry.date, entry]));
  return [...byDate.values()].sort((a, b) => (a.date < b.date ? -1 : 1));
}

export interface TrendPoint extends WeightEntry {
  readonly day: number;
  /** Mittel aller Einträge der letzten 7 Kalendertage, dieser Tag eingeschlossen */
  readonly average: number;
}

export const AVERAGE_DAYS = 7;

/**
 * Gleitender Durchschnitt über Kalendertage statt über Einträge: Fehlende Tage werden ausgelassen,
 * ältere Werte rutschen dadurch nicht ins Fenster.
 */
export function movingAverage(entries: readonly WeightEntry[], days = AVERAGE_DAYS): TrendPoint[] {
  const numbered = entries.map((entry) => ({ ...entry, day: toDay(entry.date) }));
  let start = 0;
  return numbered.map((entry, index) => {
    while (numbered[start].day <= entry.day - days) {
      start++;
    }
    const window = numbered.slice(start, index + 1);
    const sum = window.reduce((total, { weight }) => total + weight, 0);
    return { ...entry, average: sum / window.length };
  });
}

export type PeriodUnit = 'week' | 'month';

export interface PeriodChange {
  /** Erster Tag der Woche (Montag) oder des Monats */
  readonly start: string;
  /** Beginn des Zeitraums, mit dem verglichen wird */
  readonly previousStart: string;
  readonly mean: number;
  /** Unterschied der Mittelwerte in kg */
  readonly change: number;
}

function periodStart(date: string, unit: PeriodUnit): string {
  if (unit === 'month') {
    return `${date.slice(0, 7)}-01`;
  }
  const day = toDay(date);
  // Tag 0 (1.1.1970) war ein Donnerstag, also liegt der Montag bei Rest 4.
  return fromDay(day - ((((day - 4) % 7) + 7) % 7));
}

/** Vergleicht jede Woche bzw. jeden Monat mit dem vorigen Zeitraum, zu dem es Einträge gibt. */
export function periodChanges(entries: readonly WeightEntry[], unit: PeriodUnit): PeriodChange[] {
  const periods = new Map<string, number[]>();
  for (const { date, weight } of entries) {
    const start = periodStart(date, unit);
    periods.set(start, [...(periods.get(start) ?? []), weight]);
  }
  const means = [...periods].map(([start, weights]) => ({
    start,
    mean: weights.reduce((sum, weight) => sum + weight, 0) / weights.length,
  }));
  return means.slice(1).map(({ start, mean }, index) => ({
    start,
    previousStart: means[index].start,
    mean,
    change: mean - means[index].mean,
  }));
}

/** CSV mit Semikolon und Dezimalkomma, damit Excel sie auf Deutsch direkt öffnet. */
export function toCsv(entries: readonly WeightEntry[]): string {
  const rows = entries.map(({ date, weight }) => `${date};${formatDecimal(weight)}`);
  return ['Datum;Gewicht (kg)', ...rows].join('\r\n') + '\r\n';
}

const CSV_ROW = /^"?([\d.-]+)"?\s*[;,\t]\s*"?(\d+(?:[.,]\d+)?)"?\s*(?:[;,\t].*)?$/;

/** Liest eigene Exporte und Dateien, die Excel mit deutschen Datumsangaben gespeichert hat. */
export function parseCsv(
  text: string,
  maxDate = today(),
): { entries: WeightEntry[]; skipped: number } {
  const lines = text
    .replace(/^\uFEFF/, '')
    .split(/\r\n|\r|\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const entries: WeightEntry[] = [];
  let skipped = 0;
  lines.forEach((line, index) => {
    const [, rawDate = '', rawWeight = ''] = CSV_ROW.exec(line) ?? [];
    const german = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(rawDate);
    const date = german
      ? `${german[3]}-${german[2].padStart(2, '0')}-${german[1].padStart(2, '0')}`
      : rawDate;
    const weight = parseInRange(rawWeight, WEIGHT_RANGE);
    if (isValidDate(date) && date <= maxDate && weight !== null) {
      entries.push({ date, weight });
    } else if (index > 0 || /^"?\d/.test(line)) {
      // Die Kopfzeile zählt nicht als übersprungen.
      skipped++;
    }
  });
  return { entries: mergeEntries([], entries), skipped };
}
