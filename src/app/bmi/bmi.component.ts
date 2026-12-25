import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { BMI_CATEGORIES } from '../services/calculation/calculation';
import { CalculationService } from '../services/calculation/calculation.service';
import { ProfileService } from '../services/profile/profile.service';
import { HEIGHT_RANGE, WEIGHT_RANGE, decimalInRange } from '../shared/decimal';

/** Sichtbarer Ausschnitt der Skala */
const SCALE_MIN = 15;
const SCALE_MAX = 45;

@Component({
  selector: 'app-bmi',
  imports: [DecimalPipe, FormField, MatButton, MatFormFieldModule, MatInput],
  templateUrl: './bmi.component.html',
  styleUrl: './bmi.component.scss',
})
export class BmiComponent {
  protected readonly calculation = inject(CalculationService);
  private readonly profileService = inject(ProfileService);

  protected readonly categories = BMI_CATEGORIES;
  protected readonly segments = BMI_CATEGORIES.map((category, index) => ({
    tone: category.tone,
    size: (BMI_CATEGORIES[index + 1]?.from ?? SCALE_MAX) - Math.max(category.from, SCALE_MIN),
  }));

  protected readonly form = form(this.profileService.profile, (path) => {
    decimalInRange(path.height, HEIGHT_RANGE);
    decimalInRange(path.weight, WEIGHT_RANGE);
  });

  protected readonly markerPosition = computed(() => {
    const bmi = Math.min(Math.max(this.calculation.bmi() ?? 0, SCALE_MIN), SCALE_MAX);
    return ((bmi - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;
  });

  protected reset(): void {
    this.profileService.clear('height', 'weight');
    this.form().reset();
  }
}
