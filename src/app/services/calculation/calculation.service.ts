import { Injectable, computed, inject } from '@angular/core';
import { HEIGHT_RANGE, WEIGHT_RANGE, parseInRange } from '../../shared/decimal';
import { ProfileService } from '../profile/profile.service';
import {
  activityFactor,
  calculateBmi,
  calculateRmr,
  classifyBmi,
  distributeMacros,
  normalWeightRange,
} from './calculation';

/** Leitet alle Ergebnisse aus dem Profil ab. `null` heißt: Eingaben unvollständig oder ungültig. */
@Injectable({ providedIn: 'root' })
export class CalculationService {
  private readonly profile = inject(ProfileService).profile;

  private readonly weight = computed(() => parseInRange(this.profile().weight, WEIGHT_RANGE));
  private readonly height = computed(() => parseInRange(this.profile().height, HEIGHT_RANGE));

  /** Ruheumsatz in kcal pro Tag */
  readonly rmr = computed(() => {
    const { gender, ageGroup } = this.profile();
    const weight = this.weight();
    return gender && ageGroup && weight !== null ? calculateRmr(gender, ageGroup, weight) : null;
  });

  /** Aktivitätsfaktor */
  readonly pal = computed(() => {
    const { gender, activityLevel } = this.profile();
    return gender && activityLevel ? activityFactor(gender, activityLevel) : null;
  });

  /** Täglicher Energiebedarf in kcal */
  readonly total = computed(() => {
    const rmr = this.rmr();
    const pal = this.pal();
    return rmr !== null && pal !== null ? rmr * pal : null;
  });

  readonly macros = computed(() => {
    const total = this.total();
    return total !== null ? distributeMacros(total) : [];
  });

  readonly bmi = computed(() => {
    const weight = this.weight();
    const height = this.height();
    return weight !== null && height !== null ? calculateBmi(weight, height) : null;
  });

  readonly bmiCategory = computed(() => {
    const bmi = this.bmi();
    return bmi !== null ? classifyBmi(bmi) : null;
  });

  readonly normalWeight = computed(() => {
    const height = this.height();
    return height !== null ? normalWeightRange(height) : null;
  });
}
