import { HEIGHT_RANGE, WEIGHT_RANGE, decimalError, parseDecimal, parseInRange } from './decimal';

describe('parseDecimal', () => {
  it.each([
    ['72,5', 72.5],
    ['72.5', 72.5],
    [' 80 ', 80],
  ])('liest "%s"', (input, expected) => {
    expect(parseDecimal(input)).toBe(expected);
  });

  it.each(['', 'abc', '-5', '7,2,5', '1e3', '80 kg', '72,'])('lehnt "%s" ab', (input) => {
    expect(parseDecimal(input)).toBeNull();
  });
});

describe('Wertebereich', () => {
  it('schließt die Grenzen ein', () => {
    expect(parseInRange('20', WEIGHT_RANGE)).toBe(20);
    expect(parseInRange('350', WEIGHT_RANGE)).toBe(350);
    expect(parseInRange('19,9', WEIGHT_RANGE)).toBeNull();
    expect(parseInRange('350,1', WEIGHT_RANGE)).toBeNull();
  });

  it('erklärt den jeweiligen Fehler', () => {
    expect(decimalError(' ', WEIGHT_RANGE)).toBe('Bitte gib dein Gewicht in kg an.');
    expect(decimalError('abc', WEIGHT_RANGE)).toBe('Bitte gib eine Zahl ein, z. B. 72,5.');
    expect(decimalError('1,80', HEIGHT_RANGE)).toBe(
      'Bitte gib einen Wert zwischen 100 und 250 cm ein.',
    );
    expect(decimalError('180', HEIGHT_RANGE)).toBeNull();
  });
});
