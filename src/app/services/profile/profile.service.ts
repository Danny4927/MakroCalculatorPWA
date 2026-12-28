import { Injectable, inject } from '@angular/core';
import {
  ACTIVITY_LEVELS,
  AGE_GROUPS,
  ActivityLevel,
  AgeGroup,
  GENDERS,
  GOALS,
  Gender,
  Goal,
  MACRO_PLANS,
  MacroPlan,
} from '../calculation/calculation';
import { StorageService } from '../storage/storage.service';

/** Rohdaten der Formulare. Zahlen bleiben Text, damit „72,5“ möglich ist. */
export interface Profile {
  gender: Gender | null;
  ageGroup: AgeGroup | null;
  activityLevel: ActivityLevel | null;
  weight: string;
  height: string;
  goal: Goal;
  macroPlan: MacroPlan;
  /** Eiweiß in g pro kg Körpergewicht, nur für den Plan „perKg“ */
  proteinPerKg: string;
}

const EMPTY: Profile = {
  gender: null,
  ageGroup: null,
  activityLevel: null,
  weight: '',
  height: '',
  goal: 'maintain',
  macroPlan: 'balanced',
  proteinPerKg: '1,6',
};

/** Übernimmt gespeicherte Werte nur, soweit diese Version sie kennt. */
function restoreProfile(stored: unknown): Profile {
  const raw = (typeof stored === 'object' ? (stored ?? {}) : {}) as Record<string, unknown>;
  const known = <T, F>(value: unknown, allowed: readonly T[], fallback: F) =>
    allowed.includes(value as T) ? (value as T) : fallback;
  const text = (value: unknown, fallback: string) => (typeof value === 'string' ? value : fallback);
  return {
    gender: known(raw['gender'], GENDERS, EMPTY.gender),
    ageGroup: known(raw['ageGroup'], AGE_GROUPS, EMPTY.ageGroup),
    activityLevel: known(raw['activityLevel'], ACTIVITY_LEVELS, EMPTY.activityLevel),
    weight: text(raw['weight'], EMPTY.weight),
    height: text(raw['height'], EMPTY.height),
    goal: known(raw['goal'], GOALS, EMPTY.goal),
    macroPlan: known(raw['macroPlan'], MACRO_PLANS, EMPTY.macroPlan),
    proteinPerKg: text(raw['proteinPerKg'], EMPTY.proteinPerKg),
  };
}

/**
 * Gemeinsame Eingaben aller Seiten. Das Gewicht muss so nur einmal eingegeben werden, und nach dem
 * Neuladen ist alles noch da.
 */
@Injectable({ providedIn: 'root' })
export class ProfileService {
  readonly profile = inject(StorageService).persisted('makro.profile', restoreProfile);

  clear(...keys: (keyof Profile)[]): void {
    this.profile.update((profile) => {
      const cleared = keys.map((key) => [key, EMPTY[key]]);
      return { ...profile, ...Object.fromEntries(cleared) };
    });
  }
}
