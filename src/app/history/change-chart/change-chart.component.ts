import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { PeriodChange, PeriodUnit } from '../../services/history/history';
import { ChartBase, niceScale } from '../chart';

/** Veränderung je Woche oder Monat als Säulen über und unter der Nulllinie. */
@Component({
  selector: 'app-change-chart',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './change-chart.component.html',
  styleUrl: '../chart.scss',
})
export class ChangeChartComponent extends ChartBase {
  readonly changes = input.required<readonly PeriodChange[]>();
  readonly unit = input.required<PeriodUnit>();

  protected readonly top = 12;
  protected readonly bottom = 172;
  protected readonly height = 200;

  protected readonly scale = computed(() => {
    const values = this.changes().map(({ change }) => change);
    return niceScale(Math.min(0, ...values), Math.max(0, ...values), 3);
  });

  private readonly band = computed(
    () => (this.plotRight() - this.left) / Math.max(this.changes().length, 1),
  );
  protected readonly positions = computed(() =>
    this.changes().map((_, index) => this.left + (index + 0.5) * this.band()),
  );

  protected readonly bars = computed(() => {
    const width = Math.max(Math.min(this.band() - 2, 24), 1);
    const zero = this.y(0);
    return this.changes().map(({ start, change }, index) => {
      const x = this.positions()[index] - width / 2;
      const end = this.y(change);
      const radius = Math.min(4, width / 2, Math.abs(end - zero));
      const inward = end < zero ? radius : -radius;
      // Nur das Ende an der Datenseite ist abgerundet, an der Nulllinie bleibt die Säule eckig.
      const path =
        `M${x},${zero}V${end + inward}Q${x},${end} ${x + radius},${end}` +
        `H${x + width - radius}Q${x + width},${end} ${x + width},${end + inward}V${zero}Z`;
      return { start, path };
    });
  });

  /** So viele Beschriftungen, wie nebeneinander passen */
  protected readonly labels = computed(() => {
    const every = Math.ceil(56 / this.band());
    return this.changes()
      .map(({ start }, index) => ({ start, x: this.positions()[index], index }))
      .filter(({ index }) => index % every === 0);
  });

  protected readonly activeChange = computed(() => {
    const index = this.active();
    return index === null ? null : this.changes()[index];
  });

  protected y(value: number): number {
    const { min, max } = this.scale();
    return this.bottom - ((value - min) / (max - min)) * (this.bottom - this.top);
  }
}
