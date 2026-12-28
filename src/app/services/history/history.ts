/** Reine Funktionen für den Gewichtsverlauf, ohne Angular-Abhängigkeit. */
import { WEIGHT_RANGE, formatDecimal, parseInRange } from '../../shared/decimal';

export interface WeightEntry {
  /** Lokales Datum als JJJJ-MM-TT */
  readonly date: string;
  /** Lokale Uhrzeit als HH:MM. Fehlt bei Einträgen, zu denen keine bekannt ist. */
  readonly time?: string;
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

/** Aktuelle Uhrzeit des Geräts als HH:MM */
export function currentTime(now = new Date()): string {
  return [now.getHours(), now.getMinutes()].map((part) => String(part).padStart(2, '0')).join(':');
}

export function isValidTime(time: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
}

/** Eindeutig je Messung. Als Text sortiert ergibt sich die zeitliche Reihenfolge. */
export function entryKey({ date, time = '' }: Pick<WeightEntry, 'date' | 'time'>): string {
  return `${date} ${time}`.trim();
}

/**
 * Fügt Einträge ein, sortiert nach Datum und Uhrzeit. Bei gleichem Zeitpunkt gewinnt der neue
 * Eintrag.
 */
export function mergeEntries(
  existing: readonly WeightEntry[],
  added: readonly WeightEntry[],
): WeightEntry[] {
  const byKey = new Map([...existing, ...added].map((entry) => [entryKey(entry), entry]));
  return [...byKey].sort(([a], [b]) => (a < b ? -1 : 1)).map(([, entry]) => entry);
}

function mean(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

/** Mittel je Tag, damit Tage mit vielen Messungen in Durchschnitten nicht stärker zählen. */
function dailyMeans(entries: readonly WeightEntry[]): WeightEntry[] {
  const days = new Map<string, number[]>();
  for (const { date, weight } of entries) {
    const weights = days.get(date);
    if (weights) {
      weights.push(weight);
    } else {
      days.set(date, [weight]);
    }
  }
  return [...days].map(([date, weights]) => ({ date, weight: mean(weights) }));
}

export interface TrendPoint extends WeightEntry {
  readonly day: number;
  /** Tagesnummer mit Uhrzeit als Nachkommastellen, ohne Uhrzeit der Tagesbeginn */
  readonly position: number;
  /** Mittel der Tagesmittel aus den letzten 7 Kalendertagen, dieser Tag eingeschlossen */
  readonly average: number;
}

export const AVERAGE_DAYS = 7;

/**
 * Gleitender Durchschnitt über Kalendertage statt über Einträge: Fehlende Tage werden ausgelassen,
 * ältere Werte rutschen dadurch nicht ins Fenster. Alle Messungen eines Tages haben denselben Wert.
 */
export function movingAverage(entries: readonly WeightEntry[], days = AVERAGE_DAYS): TrendPoint[] {
  const numbered = dailyMeans(entries).map((entry) => ({ ...entry, day: toDay(entry.date) }));
  const averages = new Map<string, number>();
  let start = 0;
  numbered.forEach(({ date, day }, index) => {
    while (numbered[start].day <= day - days) {
      start++;
    }
    averages.set(date, mean(numbered.slice(start, index + 1).map(({ weight }) => weight)));
  });
  return entries.map((entry) => {
    const day = toDay(entry.date);
    const [hours, minutes] = (entry.time ?? '00:00').split(':').map(Number);
    return {
      ...entry,
      day,
      position: day + (hours * 60 + minutes) / 1440,
      average: averages.get(entry.date)!,
    };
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
  for (const { date, weight } of dailyMeans(entries)) {
    const start = periodStart(date, unit);
    periods.set(start, [...(periods.get(start) ?? []), weight]);
  }
  const means = [...periods].map(([start, weights]) => ({
    start,
    mean: mean(weights),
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
  const rows = entries.map((entry) => `${entryKey(entry)};${formatDecimal(entry.weight)}`);
  return ['Datum;Gewicht (kg)', ...rows].join('\r\n') + '\r\n';
}

const CSV_ROW = /^(?:"([^"]+)"|([^";,\t]+?))\s*[;,\t]\s*"?(\d+(?:[.,]\d+)?)"?\s*(?:[;,\t].*)?$/;

/** Die ersten drei Buchstaben genügen und passen auch zu Abkürzungen wie „Aug.“ oder „Sept.“. */
const MONTHS = 'jan feb mär apr mai jun jul aug sep okt nov dez'.split(' ');

/**
 * Liest „2026-08-14“, „14.08.2026“ und „14. August 2026“, jeweils auch mit Uhrzeit. Das Datum kann
 * noch ungültig sein (z. B. 30. Februar). Sekunden fallen weg.
 */
function parseTimestamp(input: string): { date: string; time?: string } | null {
  const [, rawDate = '', hour, minute] =
    /^(.+?)(?:[\sT]+(\d{1,2}):(\d{2})(?::\d{2})?)?$/.exec(input.trim()) ?? [];
  const time = hour && `${hour.padStart(2, '0')}:${minute}`;
  if (/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
    return { date: rawDate, ...(time && { time }) };
  }
  const [, day = '', month = '', year = ''] =
    /^(\d{1,2})\.\s*(\d{1,2}(?=\.)|\p{L}{3,})\.?\s*(\d{4})$/u.exec(rawDate.normalize('NFC')) ?? [];
  const monthNumber = /^\d/.test(month)
    ? Number(month)
    : MONTHS.indexOf(month.slice(0, 3).toLowerCase()) + 1;
  return monthNumber
    ? {
        date: `${year}-${String(monthNumber).padStart(2, '0')}-${day.padStart(2, '0')}`,
        ...(time && { time }),
      }
    : null;
}

/** Liest eigene Exporte, von Excel gespeicherte Dateien und Exporte der App „Renpho Health“. */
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
    const [, quoted, plain, rawWeight = ''] = CSV_ROW.exec(line) ?? [];
    const timestamp = parseTimestamp(quoted ?? plain ?? '');
    const weight = parseInRange(rawWeight, WEIGHT_RANGE);
    if (
      timestamp &&
      isValidDate(timestamp.date) &&
      timestamp.date <= maxDate &&
      (timestamp.time === undefined || isValidTime(timestamp.time)) &&
      weight !== null
    ) {
      entries.push({ ...timestamp, weight });
    } else if (index > 0 || /^"?\d/.test(line)) {
      // Die Kopfzeile zählt nicht als übersprungen.
      skipped++;
    }
  });
  return { entries: mergeEntries([], entries), skipped };
}
