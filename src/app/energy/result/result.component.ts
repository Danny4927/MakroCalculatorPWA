import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import {
  GOAL_PERCENT,
  Goal,
  MAX_PROTEIN_PERCENT,
  MacroPlan,
} from '../../services/calculation/calculation';
import { CalculationService } from '../../services/calculation/calculation.service';
import { ProfileService } from '../../services/profile/profile.service';
import { PROTEIN_RANGE, decimalError, decimalInRange } from '../../shared/decimal';

@Component({
  selector: 'app-result',
  imports: [
    DecimalPipe,
    FormField,
    MatButtonToggleModule,
    MatFormFieldModule,
    MatInput,
    MatSelectModule,
    RouterLink,
  ],
  templateUrl: './result.component.html',
  styleUrl: './result.component.scss',
})
export class ResultComponent {
  protected readonly calculation = inject(CalculationService);
  private readonly profile = inject(ProfileService).profile;

  protected readonly maxProtein = MAX_PROTEIN_PERCENT;
  protected readonly goals: { value: Goal; label: string }[] = [
    { value: 'lose', label: 'Abnehmen' },
    { value: 'maintain', label: 'Halten' },
    { value: 'gain', label: 'Zunehmen' },
  ];
  protected readonly plans: { value: MacroPlan; label: string }[] = [
    { value: 'balanced', label: 'Ausgewogen (50/30/20)' },
    { value: 'highProtein', label: 'Eiweißreich (40/30/30)' },
    { value: 'lowCarb', label: 'Low Carb (25/45/30)' },
    { value: 'perKg', label: 'Eiweiß nach Gewicht' },
  ];

  protected readonly form = form(this.profile, (path) => {
    decimalInRange(path.proteinPerKg, PROTEIN_RANGE);
  });

  protected readonly heading = computed(
    () =>
      ({
        lose: 'Dein Tagesziel zum Abnehmen',
        maintain: 'Dein täglicher Energiebedarf',
        gain: 'Dein Tagesziel zum Zunehmen',
      })[this.calculation.goal()],
  );

  /** z. B. „− 15 %“ */
  protected readonly adjustment = computed(() => {
    const percent = GOAL_PERCENT[this.calculation.goal()];
    return percent ? `${percent < 0 ? '−' : '+'} ${Math.abs(percent)} %` : null;
  });

  protected readonly proteinError = computed(() =>
    decimalError(this.profile().proteinPerKg, PROTEIN_RANGE),
  );

  protected setGoal(goal: Goal): void {
    this.profile.update((profile) => ({ ...profile, goal }));
  }
}
