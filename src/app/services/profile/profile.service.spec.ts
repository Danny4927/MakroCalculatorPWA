import { TestBed } from '@angular/core/testing';
import { ProfileService } from './profile.service';

describe('ProfileService', () => {
  it('stellt die Eingaben nach dem Neuladen wieder her', () => {
    const { profile } = TestBed.inject(ProfileService);
    profile.update((value) => ({ ...value, gender: 'female', weight: '60,5', goal: 'gain' }));
    TestBed.tick();
    TestBed.resetTestingModule();

    expect(TestBed.inject(ProfileService).profile()).toMatchObject({
      gender: 'female',
      weight: '60,5',
      goal: 'gain',
    });
  });

  it('ersetzt unbekannte Werte durch die Vorgaben', () => {
    localStorage.setItem(
      'makro.profile',
      JSON.stringify({ gender: 'x', activityLevel: 9, weight: 80, goal: 'y', height: '180' }),
    );
    expect(TestBed.inject(ProfileService).profile()).toEqual({
      gender: null,
      ageGroup: null,
      activityLevel: null,
      weight: '',
      height: '180',
      goal: 'maintain',
      macroPlan: 'balanced',
      proteinPerKg: '1,6',
    });
  });
});
