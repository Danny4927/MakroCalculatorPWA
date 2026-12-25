import { Injectable, signal } from '@angular/core';
import { ActivityLevel, AgeGroup, Gender } from '../calculation/calculation';

/** Rohdaten der Formulare. Zahlen bleiben Text, damit „72,5“ möglich ist. */
export interface Profile {
  gender: Gender | null;
  ageGroup: AgeGroup | null;
  activityLevel: ActivityLevel | null;
  weight: string;
  height: string;
}

const EMPTY: Profile = {
  gender: null,
  ageGroup: null,
  activityLevel: null,
  weight: '',
  height: '',
};

/** Gemeinsame Eingaben beider Rechner. Das Gewicht muss so nur einmal eingegeben werden. */
@Injectable({ providedIn: 'root' })
export class ProfileService {
  readonly profile = signal<Profile>(EMPTY);

  clear(...keys: (keyof Profile)[]): void {
    this.profile.update((profile) => {
      const cleared = keys.map((key) => [key, EMPTY[key]]);
      return { ...profile, ...Object.fromEntries(cleared) };
    });
  }
}
