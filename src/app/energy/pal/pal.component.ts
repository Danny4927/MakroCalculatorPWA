import { Component, ElementRef, inject } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { MatRadioModule } from '@angular/material/radio';
import { ActivityLevel } from '../../services/calculation/calculation';
import { ProfileService } from '../../services/profile/profile.service';

@Component({
  selector: 'app-pal',
  imports: [FormField, MatRadioModule],
  templateUrl: './pal.component.html',
  styleUrl: './pal.component.scss',
})
export class PalComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly levels: { value: ActivityLevel; label: string; description: string }[] = [
    { value: 1, label: 'Bettruhe', description: 'Du liegst fast den ganzen Tag.' },
    { value: 2, label: 'Sitzend', description: 'Du sitzt und bewegst dich kaum.' },
    { value: 3, label: 'Primär sitzend', description: 'Büroarbeit, kurze Wege, kein Sport.' },
    {
      value: 4,
      label: 'Zeitweise leicht aktiv',
      description: 'Büroarbeit mit gelegentlichem Gehen und Stehen.',
    },
    {
      value: 5,
      label: 'Leicht aktiv',
      description: 'Sitzende Arbeit, zwischendurch viel Gehen und Stehen.',
    },
    {
      value: 6,
      label: 'Moderat aktiv',
      description: 'Überwiegend Gehen und Stehen, z. B. im Verkauf.',
    },
    {
      value: 7,
      label: 'Überwiegend aktiv',
      description: 'Körperliche Arbeit, z. B. im Handwerk.',
    },
    {
      value: 8,
      label: 'Sehr aktiv',
      description: 'Schwere körperliche Arbeit oder intensives tägliches Training.',
    },
  ];

  protected readonly form = form(inject(ProfileService).profile, (path) => {
    required(path.activityLevel, { message: 'Bitte wähle dein Aktivitätslevel aus.' });
  });

  /** Zeigt den Fehler an und setzt den Fokus auf die Auswahl, falls nichts gewählt ist. */
  validate(): boolean {
    this.form.activityLevel().markAsTouched();
    const invalid = this.form.activityLevel().invalid();
    if (invalid) {
      this.host.nativeElement.querySelector('input')?.focus();
    }
    return !invalid;
  }

  reset(): void {
    this.form().reset();
  }
}
