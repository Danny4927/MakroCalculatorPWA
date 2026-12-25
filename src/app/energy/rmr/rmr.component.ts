import { DecimalPipe } from '@angular/common';
import { Component, ElementRef, inject } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { AgeGroup, Gender } from '../../services/calculation/calculation';
import { CalculationService } from '../../services/calculation/calculation.service';
import { ProfileService } from '../../services/profile/profile.service';
import { WEIGHT_RANGE, decimalInRange } from '../../shared/decimal';

@Component({
  selector: 'app-rmr-step',
  imports: [DecimalPipe, FormField, MatFormFieldModule, MatInput, MatRadioModule],
  templateUrl: './rmr.component.html',
})
export class RmrComponent {
  protected readonly calculation = inject(CalculationService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly genders: { value: Gender; label: string }[] = [
    { value: 'female', label: 'weiblich' },
    { value: 'male', label: 'männlich' },
  ];
  protected readonly ageGroups: { value: AgeGroup; label: string }[] = [
    { value: '10-18', label: '10–18' },
    { value: '19-30', label: '19–30' },
    { value: '31-60', label: '31–60' },
    { value: '60+', label: 'über 60' },
  ];

  protected readonly form = form(inject(ProfileService).profile, (path) => {
    required(path.gender, { message: 'Bitte wähle dein Geschlecht aus.' });
    required(path.ageGroup, { message: 'Bitte wähle deine Altersgruppe aus.' });
    decimalInRange(path.weight, WEIGHT_RANGE);
  });

  /** Zeigt alle Fehler an und setzt den Fokus auf das erste fehlerhafte Feld. */
  validate(): boolean {
    this.form().markAsTouched();
    const invalid = (['gender', 'ageGroup', 'weight'] as const).find((key) =>
      this.form[key]().invalid(),
    );
    this.host.nativeElement
      .querySelector<HTMLInputElement>(`[data-field="${invalid}"] input`)
      ?.focus();
    return !invalid;
  }

  reset(): void {
    this.form().reset();
  }
}
