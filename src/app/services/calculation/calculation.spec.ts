import {
  ActivityLevel,
  AgeGroup,
  Gender,
  MACRO_SPLITS,
  activityFactor,
  applyGoal,
  calculateBmi,
  calculateRmr,
  classifyBmi,
  distributeMacros,
  normalWeightRange,
  splitByProtein,
} from './calculation';

describe('calculateRmr', () => {
  // Referenzwerte, erzeugt mit dem CalculationService der Angular-15-Version
  const cases: [Gender, AgeGroup, number, number][] = [
    ['male', '10-18', 1526, 2056.25],
    ['male', '19-30', 1444, 1907.59],
    ['male', '31-60', 1459, 1810.48],
    ['male', '60+', 1162, 1571.05],
    ['female', '10-18', 1359, 1728.66],
    ['female', '19-30', 1231, 1676.41],
    ['female', '31-60', 1264, 1527.61],
    ['female', '60+', 1121, 1439.15],
  ];

  it.each(cases)('%s, %s: 50 kg -> %d, 80,3 kg -> %d', (gender, age, at50, at80) => {
    expect(calculateRmr(gender, age, 50)).toBeCloseTo(at50, 6);
    expect(calculateRmr(gender, age, 80.3)).toBeCloseTo(at80, 6);
  });
});

describe('activityFactor', () => {
  const levels: ActivityLevel[] = [1, 2, 3, 4, 5, 6, 7, 8];

  it.each<[Gender, number[]]>([
    ['male', [1.2, 1.3, 1.4, 1.5, 1.7, 1.8, 2.1, 2.3]],
    ['female', [1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 2]],
  ])('entspricht für %s der Angular-15-Version', (gender, expected) => {
    expect(levels.map((level) => activityFactor(gender, level))).toEqual(expected);
  });
});

describe('distributeMacros', () => {
  it('verteilt 2000 kcal auf 250 g Kohlenhydrate, 66,7 g Fett und 100 g Eiweiß', () => {
    const [carbs, fat, protein] = distributeMacros(2000);

    expect(carbs).toMatchObject({ name: 'Kohlenhydrate', kcal: 1000, grams: 250 });
    expect(fat).toMatchObject({ name: 'Fett', kcal: 600 });
    expect(fat.grams).toBeCloseTo(66.67, 2);
    expect(protein).toMatchObject({ name: 'Eiweiß', kcal: 400, grams: 100 });
  });

  it('verteilt die gesamte Energie', () => {
    const sum = distributeMacros(3242.9).reduce((total, macro) => total + macro.kcal, 0);
    expect(sum).toBeCloseTo(3242.9, 6);
  });
});

describe('BMI', () => {
  it('berechnet Gewicht durch Größe zum Quadrat, gerundet auf eine Nachkommastelle', () => {
    expect(calculateBmi(80, 180)).toBe(24.7);
    expect(calculateBmi(50, 200)).toBe(12.5);
  });

  it.each([
    [18.4, 'Untergewicht'],
    [18.5, 'Normalgewicht'],
    [24.9, 'Normalgewicht'],
    [25, 'Übergewicht'],
    [29.9, 'Übergewicht'],
    [30, 'Adipositas Grad I'],
    [34.9, 'Adipositas Grad I'],
    [35, 'Adipositas Grad II'],
    [39.9, 'Adipositas Grad II'],
    [40, 'Adipositas Grad III'],
  ])('ordnet %d als %s ein', (bmi, label) => {
    expect(classifyBmi(bmi).label).toBe(label);
  });

  it('nennt für jede Größe eine Spanne, deren Grenzen selbst Normalgewicht sind', () => {
    expect(normalWeightRange(180)).toEqual({ min: 60, max: 80.6 });
    for (let height = 100; height <= 250; height++) {
      const { min, max } = normalWeightRange(height);
      expect(classifyBmi(calculateBmi(min, height)).label).toBe('Normalgewicht');
      expect(classifyBmi(calculateBmi(max, height)).label).toBe('Normalgewicht');
    }
  });
});

describe('applyGoal', () => {
  it('zieht 15 % ab oder schlägt 10 % auf', () => {
    expect(applyGoal(2000, 'lose')).toBe(1700);
    expect(applyGoal(2000, 'maintain')).toBe(2000);
    expect(applyGoal(2000, 'gain')).toBe(2200);
  });
});

describe('Makro-Verteilung', () => {
  it.each(Object.entries(MACRO_SPLITS))('%s ergibt 100 %%', (_, { carbs, fat, protein }) => {
    expect(carbs + fat + protein).toBe(100);
  });

  it('richtet Eiweiß nach dem Körpergewicht aus', () => {
    const { split, capped } = splitByProtein(2000, 75, 2);
    expect(split).toEqual({ carbs: 40, fat: 30, protein: 30 });
    expect(capped).toBe(false);
    expect(distributeMacros(2000, split)[2].grams).toBe(150);
  });

  it('begrenzt Eiweiß auf 40 % der Energie', () => {
    expect(splitByProtein(2000, 150, 2.5)).toEqual({
      split: { carbs: 30, fat: 30, protein: 40 },
      capped: true,
    });
  });
});
