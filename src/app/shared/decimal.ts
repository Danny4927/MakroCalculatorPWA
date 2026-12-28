import { SchemaPath, validate } from '@angular/forms/signals';

/** Liest eine Zahl mit Komma oder Punkt als Dezimaltrenner. Alles andere ergibt `null`. */
export function parseDecimal(input: string): number | null {
  const normalized = input.trim().replace(',', '.');
  return /^\d+(\.\d+)?$/.test(normalized) ? Number(normalized) : null;
}

export interface DecimalRange {
  readonly min: number;
  readonly max: number;
  readonly label: string;
  readonly unit: string;
  readonly example: string;
}

export const WEIGHT_RANGE: DecimalRange = {
  min: 20,
  max: 350,
  label: 'dein Gewicht',
  unit: 'kg',
  example: '72,5',
};

export const HEIGHT_RANGE: DecimalRange = {
  min: 100,
  max: 250,
  label: 'deine Größe',
  unit: 'cm',
  example: '178',
};

export const PROTEIN_RANGE: DecimalRange = {
  min: 0.8,
  max: 2.5,
  label: 'dein Eiweiß',
  unit: 'g pro kg',
  example: '1,6',
};

/** Schreibt eine Zahl so, wie sie in den Feldern eingegeben wird, z. B. „72,5“. */
export function formatDecimal(value: number): string {
  return String(Math.round(value * 100) / 100).replace('.', ',');
}

/** Wie `parseDecimal`, aber `null` außerhalb des plausiblen Bereichs. */
export function parseInRange(input: string, range: DecimalRange): number | null {
  const value = parseDecimal(input);
  return value !== null && value >= range.min && value <= range.max ? value : null;
}

export function decimalError(input: string, range: DecimalRange): string | null {
  if (!input.trim()) {
    return `Bitte gib ${range.label} in ${range.unit} an.`;
  }
  if (parseDecimal(input) === null) {
    return `Bitte gib eine Zahl ein, z. B. ${range.example}.`;
  }
  if (parseInRange(input, range) === null) {
    return `Bitte gib einen Wert zwischen ${formatDecimal(range.min)} und ${formatDecimal(range.max)} ${range.unit} ein.`;
  }
  return null;
}

/** Signal-Forms-Regel für ein Zahlenfeld, das als Text eingegeben wird. */
export function decimalInRange(path: SchemaPath<string>, range: DecimalRange): void {
  validate(path, ({ value }) => {
    const message = decimalError(value(), range);
    return message ? { kind: 'decimal', message } : null;
  });
}
