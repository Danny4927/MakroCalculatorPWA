import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { TrendPoint, entryKey, fromDay } from '../../services/history/history';
import { ChartBase, niceScale } from '../chart';

/** Gewicht über die Zeit, wahlweise mit gleitendem Durchschnitt. */
@Component({
  selector: 'app-trend-chart',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './trend-chart.component.html',
  styleUrl: '../chart.scss',
})
export class TrendChartComponent extends ChartBase {
  readonly points = input.required<readonly TrendPoint[]>();
  readonly showAverage = input(true);

  protected readonly entryKey = entryKey;
  protected readonly top = 12;
  protected readonly bottom = 232;
  protected readonly height = 260;

  protected readonly scale = computed(() => {
    const values = this.points().flatMap(({ weight, average }) =>
      this.showAverage() ? [weight, average] : [weight],
    );
    return niceScale(Math.min(...values), Math.max(...values));
  });

  protected readonly positions = computed(() => {
    const points = this.points();
    const first = points[0]?.position ?? 0;
    const span = (points.at(-1)?.position ?? 0) - first;
    const plot = this.plotRight() - this.left;
    // Ein einzelner Punkt steht in der Mitte.
    return points.map(
      ({ position }) => this.left + (span ? (position - first) / span : 0.5) * plot,
    );
  });

  protected readonly activePoint = computed(() => {
    const index = this.active();
    return index === null ? null : { ...this.points()[index], x: this.positions()[index] };
  });

  protected readonly weightPath = computed(() =>
    this.line(this.points().map(({ weight }) => weight)),
  );
  protected readonly averagePath = computed(() =>
    this.line(this.points().map(({ average }) => average)),
  );
  /** Fläche unter der jeweils wichtigsten Linie */
  protected readonly areaPath = computed(() => {
    const positions = this.positions();
    const line = this.showAverage() ? this.averagePath() : this.weightPath();
    return `${line}L${positions.at(-1)},${this.bottom}L${positions[0]},${this.bottom}Z`;
  });

  /** Einzelne Punkte nur, solange sie sich nicht zu einem Band verdichten. */
  protected readonly showDots = computed(
    () => this.points().length * 9 <= this.plotRight() - this.left,
  );

  protected readonly dateTicks = computed(() => {
    const points = this.points();
    const first = points[0];
    const last = points[points.length - 1];
    const plot = this.plotRight() - this.left;
    if (first.day === last.day) {
      return [{ date: first.date, x: this.left + plot / 2, anchor: 'middle' }];
    }
    // Höchstens ein Schritt pro Tag, sonst stünde ein Datum doppelt da.
    const steps = Math.min(last.day - first.day, this.width() < 480 ? 2 : 4);
    return Array.from({ length: steps + 1 }, (_, index) => {
      const share = index / steps;
      const position = first.position + share * (last.position - first.position);
      return {
        // Der Zuschlag gleicht Rundungsfehler kurz vor Mitternacht aus.
        date: fromDay(Math.floor(position + 1e-6)),
        x: this.left + share * plot,
        anchor: index === 0 ? 'start' : index === steps ? 'end' : 'middle',
      };
    });
  });
  protected readonly dateFormat = computed(() => {
    const points = this.points();
    return points[points.length - 1].day - points[0].day > 300 ? 'MMM yy' : 'd. MMM';
  });

  protected y(value: number): number {
    const { min, max } = this.scale();
    return this.bottom - ((value - min) / (max - min)) * (this.bottom - this.top);
  }

  private line(values: readonly number[]): string {
    const positions = this.positions();
    return values
      .map(
        (value, index) =>
          `${index ? 'L' : 'M'}${positions[index].toFixed(1)},${this.y(value).toFixed(1)}`,
      )
      .join('');
  }
}
