/** Reine Rechenfunktionen ohne Angular-Abhängigkeit. */

export const GENDERS = ['male', 'female'] as const;
export const AGE_GROUPS = ['10-18', '19-30', '31-60', '60+'] as const;
export const ACTIVITY_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8] as const;
export const GOALS = ['lose', 'maintain', 'gain'] as const;
export const MACRO_PLANS = ['balanced', 'highProtein', 'lowCarb', 'perKg'] as const;

export type Gender = (typeof GENDERS)[number];
export type AgeGroup = (typeof AGE_GROUPS)[number];
export type ActivityLevel = (typeof ACTIVITY_LEVELS)[number];
export type Goal = (typeof GOALS)[number];
export type MacroPlan = (typeof MACRO_PLANS)[number];

/** Ruheumsatz = factor * Gewicht (kg) + base */
const RMR_FORMULAS: Record<Gender, Record<AgeGroup, { factor: number; base: number }>> = {
  male: {
    '10-18': { factor: 17.5, base: 651 },
    '19-30': { factor: 15.3, base: 679 },
    '31-60': { factor: 11.6, base: 879 },
    '60+': { factor: 13.5, base: 487 },
  },
  female: {
    '10-18': { factor: 12.2, base: 749 },
    '19-30': { factor: 14.7, base: 496 },
    '31-60': { factor: 8.7, base: 829 },
    '60+': { factor: 10.5, base: 596 },
  },
};

const PAL_FACTORS: Record<Gender, Record<ActivityLevel, number>> = {
  male: { 1: 1.2, 2: 1.3, 3: 1.4, 4: 1.5, 5: 1.7, 6: 1.8, 7: 2.1, 8: 2.3 },
  female: { 1: 1.2, 2: 1.3, 3: 1.4, 4: 1.5, 5: 1.6, 6: 1.7, 7: 1.8, 8: 2.0 },
};

export function calculateRmr(gender: Gender, ageGroup: AgeGroup, weightKg: number): number {
  const { factor, base } = RMR_FORMULAS[gender][ageGroup];
  return factor * weightKg + base;
}

export function activityFactor(gender: Gender, level: ActivityLevel): number {
  return PAL_FACTORS[gender][level];
}

/** Abweichung vom Energiebedarf in Prozent */
export const GOAL_PERCENT: Record<Goal, number> = { lose: -15, maintain: 0, gain: 10 };

export function applyGoal(totalKcal: number, goal: Goal): number {
  return (totalKcal * (100 + GOAL_PERCENT[goal])) / 100;
}

/** Anteile an der Energie in Prozent, zusammen 100 */
export interface MacroSplit {
  readonly carbs: number;
  readonly fat: number;
  readonly protein: number;
}

export const MACRO_SPLITS: Record<Exclude<MacroPlan, 'perKg'>, MacroSplit> = {
  balanced: { carbs: 50, fat: 30, protein: 20 },
  highProtein: { carbs: 40, fat: 30, protein: 30 },
  lowCarb: { carbs: 25, fat: 45, protein: 30 },
};

/** Obergrenze für Eiweiß, damit bei hohem Gewicht noch Platz für Kohlenhydrate bleibt */
export const MAX_PROTEIN_PERCENT = 40;

/** Eiweiß nach Körpergewicht, 30 % Fett, der Rest Kohlenhydrate. */
export function splitByProtein(
  targetKcal: number,
  weightKg: number,
  gramsPerKg: number,
): { split: MacroSplit; capped: boolean } {
  const wanted = ((weightKg * gramsPerKg * 4) / targetKcal) * 100;
  const protein = Math.min(wanted, MAX_PROTEIN_PERCENT);
  return {
    split: { carbs: 70 - protein, fat: 30, protein },
    capped: wanted > MAX_PROTEIN_PERCENT,
  };
}

export interface Macro {
  readonly key: keyof MacroSplit;
  readonly name: string;
  readonly percent: number;
  readonly kcal: number;
  readonly grams: number;
}

const MACROS = [
  { key: 'carbs', name: 'Kohlenhydrate', kcalPerGram: 4 },
  { key: 'fat', name: 'Fett', kcalPerGram: 9 },
  { key: 'protein', name: 'Eiweiß', kcalPerGram: 4 },
] as const;

export function distributeMacros(
  targetKcal: number,
  split: MacroSplit = MACRO_SPLITS.balanced,
): Macro[] {
  return MACROS.map(({ key, name, kcalPerGram }) => {
    const percent = split[key];
    const kcal = (targetKcal * percent) / 100;
    return { key, name, percent, kcal, grams: kcal / kcalPerGram };
  });
}

export interface BmiCategory {
  readonly label: string;
  /** Untere Grenze (inklusive). */
  readonly from: number;
  readonly range: string;
  readonly tone: 'low' | 'normal' | 'raised' | 'high';
}

/** Klassifikation der WHO für Erwachsene. */
export const BMI_CATEGORIES: readonly BmiCategory[] = [
  { label: 'Untergewicht', from: 0, range: 'unter 18,5', tone: 'low' },
  { label: 'Normalgewicht', from: 18.5, range: '18,5 – 24,9', tone: 'normal' },
  { label: 'Übergewicht', from: 25, range: '25,0 – 29,9', tone: 'raised' },
  { label: 'Adipositas Grad I', from: 30, range: '30,0 – 34,9', tone: 'high' },
  { label: 'Adipositas Grad II', from: 35, range: '35,0 – 39,9', tone: 'high' },
  { label: 'Adipositas Grad III', from: 40, range: 'ab 40,0', tone: 'high' },
];

/**
 * BMI = Gewicht (kg) / Größe (m)², auf eine Nachkommastelle gerundet.
 * Der gerundete Wert wird auch eingeordnet, damit Anzeige und Kategorie nie widersprüchlich sind.
 */
export function calculateBmi(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

export function classifyBmi(bmi: number): BmiCategory {
  return BMI_CATEGORIES.findLast((category) => bmi >= category.from) ?? BMI_CATEGORIES[0];
}

/** Gewichtsspanne (kg), die bei dieser Größe einem BMI von 18,5 bis 24,9 entspricht. */
export function normalWeightRange(heightCm: number): { min: number; max: number } {
  const squared = (heightCm / 100) ** 2;
  return {
    min: Math.ceil(18.5 * squared * 10) / 10,
    max: Math.floor(24.9 * squared * 10) / 10,
  };
}
