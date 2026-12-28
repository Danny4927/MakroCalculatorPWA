import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'energiebedarf' },
  {
    path: 'energiebedarf',
    title: 'Energiebedarf – MakroCalculator',
    loadComponent: () => import('./energy/energy.component').then((m) => m.EnergyComponent),
  },
  {
    path: 'bmi',
    title: 'BMI-Rechner – MakroCalculator',
    loadComponent: () => import('./bmi/bmi.component').then((m) => m.BmiComponent),
  },
  {
    path: 'verlauf',
    title: 'Gewichtsverlauf – MakroCalculator',
    loadComponent: () => import('./history/history.component').then((m) => m.HistoryComponent),
  },
  { path: '**', redirectTo: 'energiebedarf' },
];
