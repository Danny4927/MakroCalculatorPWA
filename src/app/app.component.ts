import { Component, inject } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { UpdateService } from './services/update/update.service';

@Component({
  selector: 'app-root',
  imports: [MatTabsModule, MatToolbar, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  protected readonly links = [
    { path: '/energiebedarf', label: 'Energiebedarf' },
    { path: '/bmi', label: 'BMI-Rechner' },
    { path: '/verlauf', label: 'Verlauf' },
  ];

  constructor() {
    inject(UpdateService).watch();
  }
}
