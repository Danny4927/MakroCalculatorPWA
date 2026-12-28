import { TestBed } from '@angular/core/testing';
import { Profile, ProfileService } from '../profile/profile.service';
import { CalculationService } from './calculation.service';

describe('CalculationService', () => {
  let service: CalculationService;
  let profileService: ProfileService;

  const set = (changes: Partial<Profile>) =>
    profileService.profile.update((profile) => ({ ...profile, ...changes }));

  beforeEach(() => {
    service = TestBed.inject(CalculationService);
    profileService = TestBed.inject(ProfileService);
  });

  it('liefert ohne Eingaben keine Ergebnisse', () => {
    expect(service.rmr()).toBeNull();
    expect(service.pal()).toBeNull();
    expect(service.total()).toBeNull();
    expect(service.macros()).toEqual([]);
    expect(service.bmi()).toBeNull();
    expect(service.bmiCategory()).toBeNull();
    expect(service.normalWeight()).toBeNull();
  });

  it('berechnet den Energiebedarf wie die Angular-15-Version', () => {
    set({ gender: 'male', ageGroup: '19-30', weight: '80,3', activityLevel: 5 });

    expect(service.rmr()).toBeCloseTo(1907.59, 6);
    expect(service.pal()).toBe(1.7);
    expect(service.total()).toBeCloseTo(3242.903, 6);
    expect(service.macros()).toHaveLength(3);
  });

  it('passt den Aktivitätsfaktor an, wenn das Geschlecht nachträglich geändert wird', () => {
    set({ gender: 'male', activityLevel: 8 });
    expect(service.pal()).toBe(2.3);

    set({ gender: 'female' });
    expect(service.pal()).toBe(2);
  });

  it('verwirft das Ergebnis, sobald eine Eingabe ungültig wird', () => {
    set({ gender: 'male', ageGroup: '19-30', weight: '80', height: '180' });
    expect(service.bmi()).toBe(24.7);

    set({ weight: '-5' });
    expect(service.rmr()).toBeNull();
    expect(service.bmi()).toBeNull();
  });

  it('löscht nur die genannten Felder', () => {
    set({ gender: 'male', weight: '80', height: '180' });
    profileService.clear('gender', 'weight');

    expect(profileService.profile()).toMatchObject({ gender: null, weight: '', height: '180' });
  });

  describe('Ziel', () => {
    const adult: Partial<Profile> = {
      gender: 'male',
      ageGroup: '19-30',
      weight: '80,3',
      activityLevel: 5,
      goal: 'lose',
    };

    it('senkt die Energie zum Abnehmen', () => {
      set(adult);
      expect(service.target()).toBeCloseTo(2756.47, 2);
      expect(service.macros().reduce((sum, { kcal }) => sum + kcal, 0)).toBeCloseTo(2756.47, 2);
    });

    it('sperrt Abnehmen für Minderjährige und bei Untergewicht', () => {
      set({ ...adult, ageGroup: '10-18' });
      expect(service.loseBlocked()).toBe('minor');
      expect(service.goal()).toBe('maintain');

      set({ ageGroup: '19-30', height: '215' });
      expect(service.loseBlocked()).toBe('underweight');
      expect(service.target()).toBe(service.total());

      set({ height: '180' });
      expect(service.loseBlocked()).toBeNull();
      expect(service.goal()).toBe('lose');
    });

    it('zeigt bei ungültigem Eiweiß keine Makros', () => {
      set({ ...adult, macroPlan: 'perKg', proteinPerKg: '9' });
      expect(service.macros()).toEqual([]);
      set({ proteinPerKg: '2' });
      expect(service.macros()[2].grams).toBeCloseTo(160.6, 6);
    });
  });
});
