import { Injectable, computed, inject } from '@angular/core';
import { HEIGHT_RANGE, PROTEIN_RANGE, WEIGHT_RANGE, parseInRange } from '../../shared/decimal';
import { ProfileService } from '../profile/profile.service';
import {
  Goal,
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

  /** Grund, aus dem „Abnehmen“ nicht angeboten wird. `null` heißt: erlaubt. */
  readonly loseBlocked = computed(() => {
    if (this.profile().ageGroup === '10-18') {
      return 'minor' as const;
    }
    const bmi = this.bmi();
    return bmi !== null && bmi < 18.5 ? ('underweight' as const) : null;
  });

  /** Gewähltes Ziel. Ein nachträglich gesperrtes „Abnehmen“ zählt als „Halten“. */
  readonly goal = computed<Goal>(() => {
    const { goal } = this.profile();
    return goal === 'lose' && this.loseBlocked() ? 'maintain' : goal;
  });

  /** Tägliche Energie für das gewählte Ziel in kcal */
  readonly target = computed(() => {
    const total = this.total();
    return total !== null ? applyGoal(total, this.goal()) : null;
  });

  private readonly split = computed(() => {
    const { macroPlan, proteinPerKg } = this.profile();
    if (macroPlan !== 'perKg') {
      return { split: MACRO_SPLITS[macroPlan], capped: false };
    }
    const target = this.target();
    const weight = this.weight();
    const gramsPerKg = parseInRange(proteinPerKg, PROTEIN_RANGE);
    return target !== null && weight !== null && gramsPerKg !== null
      ? splitByProtein(target, weight, gramsPerKg)
      : null;
  });

  readonly macros = computed(() => {
    const target = this.target();
    const split = this.split();
    return target !== null && split !== null ? distributeMacros(target, split.split) : [];
  });

  /** `true`, wenn das gewünschte Eiweiß die Obergrenze überschreitet. */
  readonly proteinCapped = computed(() => this.split()?.capped ?? false);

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
