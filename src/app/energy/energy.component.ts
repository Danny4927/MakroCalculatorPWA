import { Component, DOCUMENT, Injector, afterNextRender, inject, viewChild } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { CalculationService } from '../services/calculation/calculation.service';
import { ProfileService } from '../services/profile/profile.service';
import { IntroComponent } from './intro/intro.component';
import { PalComponent } from './pal/pal.component';
import { ResultComponent } from './result/result.component';
import { RmrComponent } from './rmr/rmr.component';

@Component({
  selector: 'app-energy',
  imports: [
    IntroComponent,
    MatButton,
    MatStepperModule,
    PalComponent,
    ResultComponent,
    RmrComponent,
  ],
  templateUrl: './energy.component.html',
  styleUrl: './energy.component.scss',
})
export class EnergyComponent {
  protected readonly calculation = inject(CalculationService);
  private readonly profileService = inject(ProfileService);
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);

  private readonly stepper = viewChild.required(MatStepper);
  private readonly rmrStep = viewChild.required(RmrComponent);
  private readonly palStep = viewChild.required(PalComponent);

  /** Wer schon alles eingegeben hat, landet beim nächsten Besuch direkt beim Ergebnis. */
  protected readonly initialStep = this.calculation.total() !== null ? 2 : 0;

  protected submitRmr(event: Event): void {
    event.preventDefault();
    if (this.rmrStep().validate()) {
      this.advance();
    }
  }

  protected submitPal(event: Event): void {
    event.preventDefault();
    if (this.palStep().validate()) {
      this.advance();
    }
  }

  /**
   * Der Stepper prüft `completed`, das erst mit dem Rendern aktualisiert wird. Ohne das Warten
   * bliebe er stehen, wenn Enter unmittelbar auf die letzte Eingabe folgt.
   */
  private advance(): void {
    afterNextRender(() => this.stepper().next(), { injector: this.injector });
  }

  protected restart(): void {
    this.profileService.clear(
      'gender',
      'ageGroup',
      'activityLevel',
      'weight',
      'goal',
      'macroPlan',
      'proteinPerKg',
    );
    this.rmrStep().reset();
    this.palStep().reset();
    this.stepper().reset();
  }

  protected scrollToTop(): void {
    this.document.defaultView?.scrollTo({ top: 0 });
  }
}
