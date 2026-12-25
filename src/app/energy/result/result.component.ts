import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CalculationService } from '../../services/calculation/calculation.service';

@Component({
  selector: 'app-result',
  imports: [DecimalPipe],
  templateUrl: './result.component.html',
})
export class ResultComponent {
  protected readonly calculation = inject(CalculationService);
}
