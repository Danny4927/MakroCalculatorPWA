import {
  WeightEntry,
  isValidDate,
  mergeEntries,
  movingAverage,
  parseCsv,
  periodChanges,
  toCsv,
  today,
} from './history';

const entry = (date: string, weight: number): WeightEntry => ({ date, weight });

describe('today', () => {
  it('nutzt das lokale Datum, auch kurz vor und nach Mitternacht', () => {
    expect(today(new Date(2026, 11, 28, 23, 59))).toBe('2026-12-28');
    expect(today(new Date(2026, 11, 29, 0, 1))).toBe('2026-12-29');
  });
});

describe('isValidDate', () => {
  it.each(['2024-02-29', '2026-12-31'])('akzeptiert %s', (date) => {
    expect(isValidDate(date)).toBe(true);
  });
  it.each(['', '2026-02-30', '2025-02-29', '28.12.2026', '0026-12-28'])('lehnt "%s" ab', (date) => {
    expect(isValidDate(date)).toBe(false);
  });
});

describe('mergeEntries', () => {
  it('sortiert und ersetzt gleiche Tage durch den neuen Wert', () => {
    const merged = mergeEntries(
      [entry('2026-01-01', 80), entry('2026-01-03', 79)],
      [entry('2026-01-02', 81), entry('2026-01-03', 78)],
    );
    expect(merged).toEqual([
      entry('2026-01-01', 80),
      entry('2026-01-02', 81),
      entry('2026-01-03', 78),
    ]);
  });
});

describe('movingAverage', () => {
  const averages = (entries: WeightEntry[]) => movingAverage(entries).map((p) => p.average);

  it('mittelt genau sieben Tage', () => {
    const entries = [70, 71, 72, 73, 74, 75, 76, 84].map((weight, index) =>
      entry(`2026-01-0${index + 1}`, weight),
    );
    const result = averages(entries);
    expect(result[0]).toBe(70);
    expect(result[6]).toBe(73);
    // Der 1. Januar liegt am 8. nicht mehr im Fenster.
    expect(result[7]).toBe(75);
  });

  it('zählt Kalendertage, nicht Einträge', () => {
    expect(averages([entry('2026-01-01', 80), entry('2026-01-07', 70)])).toEqual([80, 75]);
    expect(averages([entry('2026-01-01', 80), entry('2026-01-08', 70)])).toEqual([80, 70]);
  });

  it('rechnet über die Zeitumstellung hinweg richtig', () => {
    expect(averages([entry('2026-03-25', 80), entry('2026-03-31', 70)])).toEqual([80, 75]);
    expect(averages([entry('2026-03-25', 80), entry('2026-04-01', 70)])).toEqual([80, 70]);
  });
});

describe('periodChanges', () => {
  it('vergleicht Wochenmittel, Wochen beginnen am Montag', () => {
    const changes = periodChanges(
      [
        entry('2026-12-14', 80), // Montag
        entry('2026-12-20', 82), // Sonntag derselben Woche
        entry('2026-12-21', 80), // Montag darauf
      ],
      'week',
    );
    expect(changes).toEqual([
      { start: '2026-12-21', previousStart: '2026-12-14', mean: 80, change: -1 },
    ]);
  });

  it('überspringt Monate ohne Einträge', () => {
    const [change] = periodChanges([entry('2025-12-31', 80), entry('2026-02-01', 78)], 'month');
    expect(change).toMatchObject({
      start: '2026-02-01',
      previousStart: '2025-12-01',
      change: -2,
    });
  });
});

describe('CSV', () => {
  const entries = [entry('2026-01-01', 80), entry('2026-01-02', 79.5)];

  it('liest den eigenen Export verlustfrei', () => {
    expect(toCsv(entries)).toBe('Datum;Gewicht (kg)\r\n2026-01-01;80\r\n2026-01-02;79,5\r\n');
    expect(parseCsv('\uFEFF' + toCsv(entries))).toEqual({ entries, skipped: 0 });
  });

  it.each([
    ['von Excel gespeichert', 'Datum;Gewicht\n01.01.2026;80\n2.1.2026;79,5'],
    ['mit Komma getrennt', 'date,weight\n2026-01-01,80\n2026-01-02,79.5'],
    ['mit Anführungszeichen', '"2026-01-01";"80"\n"2026-01-02";"79,5"'],
  ])('liest Dateien %s', (_, text) => {
    expect(parseCsv(text)).toEqual({ entries, skipped: 0 });
  });

  describe('mit einem Export aus Renpho Health', () => {
    const header =
      'Messdatum,Gewicht(kg),BMI,Körperfett(%),Fettfreies Körpergewicht(kg),Subkutanes Fett(%),' +
      'Viszeralfett,Körperwasser(%),Skelettmuskel(%),Muskelmasse(kg),Knochenmasse(kg),Protein(%),' +
      'Grundumsatz(kcal),Stoffwechselalter,Bemerkungen';
    const row = (date: string, weight: string) =>
      `"${date}",${weight},23.9,14.6,64.6,12.6,6.0,61.7,55.2,61.3,3.23,19.5,1764.0,34.0,--`;

    it('liest Datum und Gewicht', () => {
      const text = [
        header,
        row('14. August 2026 07:30:40', '75.6'),
        row('1. März 2026 07:05:00', '76.0'),
      ].join('\n');
      expect(parseCsv(text, '2026-12-31')).toEqual({
        entries: [entry('2026-03-01', 76), entry('2026-08-14', 75.6)],
        skipped: 0,
      });
    });

    it('nimmt die früheste Messung des Tages, egal in welcher Reihenfolge', () => {
      const rows = [
        row('14. August 2026 21:10:00', '77.1'),
        row('14. August 2026 07:30:40', '75.6'),
        row('14. August 2026 12:00:00', '76.4'),
      ];
      const expected = { entries: [entry('2026-08-14', 75.6)], skipped: 0 };
      expect(parseCsv([header, ...rows].join('\n'), '2026-12-31')).toEqual(expected);
      expect(parseCsv([header, ...rows.reverse()].join('\n'), '2026-12-31')).toEqual(expected);
    });

    it.each(
      'Januar Februar März April Mai Juni Juli August September Oktober November Dezember'
        .split(' ')
        .map((name, index) => [name, `2025-${String(index + 1).padStart(2, '0')}-05`]),
    )('kennt den Monat %s', (name, date) => {
      expect(parseCsv(row(`5. ${name} 2025 07:00:00`, '80.0')).entries).toEqual([entry(date, 80)]);
    });

    it('überspringt ungültige Tage und unbekannte Monate', () => {
      const text = [
        header,
        row('30. Februar 2026 07:00:00', '80.0'),
        row('3. Foo 2026 07:00:00', '80.0'),
      ].join('\n');
      expect(parseCsv(text, '2026-12-31')).toEqual({ entries: [], skipped: 2 });
    });
  });

  it('überspringt unlesbare, unplausible und zukünftige Zeilen', () => {
    const text = 'Datum;Gewicht\n2026-01-01;80\nabc\n2026-01-02;800\n2026-02-30;80\n2026-01-09;80';
    expect(parseCsv(text, '2026-01-08')).toEqual({ entries: [entries[0]], skipped: 4 });
  });
});
