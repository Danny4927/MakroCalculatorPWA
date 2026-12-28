import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, DOCUMENT, DestroyRef, computed, inject, signal } from '@angular/core';
import { FormField, form, validate } from '@angular/forms/signals';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
  WeightEntry,
  currentTime,
  entryKey,
  fromDay,
  isValidDate,
  parseCsv,
  periodChanges,
  toCsv,
  toDay,
  today,
} from '../services/history/history';
import { HistoryService } from '../services/history/history.service';
import { StorageService } from '../services/storage/storage.service';
import { WEIGHT_RANGE, decimalInRange, parseDecimal } from '../shared/decimal';
import { ChangeChartComponent } from './change-chart/change-chart.component';
import { TrendChartComponent } from './trend-chart/trend-chart.component';

const MAX_BARS = 24;
const SHORT_LIST = 10;

@Component({
  selector: 'app-history',
  imports: [
    ChangeChartComponent,
    DatePipe,
    DecimalPipe,
    FormField,
    MatButton,
    MatButtonToggleModule,
    MatFormFieldModule,
    MatIconButton,
    MatInput,
    MatSlideToggle,
    TrendChartComponent,
  ],
  templateUrl: './history.component.html',
  styleUrl: './history.component.scss',
})
export class HistoryComponent {
  protected readonly history = inject(HistoryService);
  protected readonly storage = inject(StorageService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly document = inject(DOCUMENT);

  private readonly currentDay = signal(today());
  protected readonly entryKey = entryKey;

  /** Zuletzt vorgeschlagener Zeitpunkt für einen neuen Eintrag */
  private suggested = { date: today(), time: currentTime() };
  private readonly draft = signal({ ...this.suggested, weight: '' });
  protected readonly form = form(this.draft, (path) => {
    validate(path.date, ({ value }) => {
      if (!isValidDate(value())) {
        return { kind: 'date', message: 'Bitte gib ein Datum an.' };
      }
      return value() > this.currentDay()
        ? { kind: 'date', message: 'Das Datum liegt in der Zukunft.' }
        : null;
    });
    decimalInRange(path.weight, WEIGHT_RANGE);
  });
  /** Eintrag, den das Speichern überschreiben würde */
  protected readonly existing = computed(() =>
    this.history.entries().find((entry) => entryKey(entry) === entryKey(this.draft())),
  );

  /** Zeitraum in Tagen, 0 steht für alles */
  protected readonly ranges = [
    { days: 30, label: '30 Tage' },
    { days: 90, label: '90 Tage' },
    { days: 365, label: '1 Jahr' },
    { days: 0, label: 'Alle' },
  ];
  protected readonly range = signal(90);
  protected readonly showAverage = signal(true);
  protected readonly showAll = signal(false);

  /** Erster Tag des gewählten Zeitraums */
  private readonly from = computed(() =>
    this.range() ? fromDay(toDay(this.currentDay()) - this.range() + 1) : '',
  );

  /** Die Durchschnitte stammen aus dem ganzen Verlauf und stimmen so auch am linken Rand. */
  protected readonly points = computed(() =>
    this.history.trend().filter(({ date }) => date >= this.from()),
  );
  protected readonly rows = computed(() => {
    const newestFirst = this.points().toReversed();
    return this.showAll() ? newestFirst : newestFirst.slice(0, SHORT_LIST);
  });

  protected readonly summary = computed(() => {
    const points = this.points();
    const latest = points.at(-1);
    if (!latest) {
      return null;
    }
    const value = (point: (typeof points)[number]) =>
      this.showAverage() ? point.average : point.weight;
    const weights = points.map(({ weight }) => weight);
    return {
      latest,
      current: value(latest),
      change: points.length > 1 ? value(latest) - value(points[0]) : null,
      min: Math.min(...weights),
      max: Math.max(...weights),
    };
  });

  protected readonly unit = computed(() => {
    const points = this.points();
    const days = points.length ? points[points.length - 1].day - points[0].day : 0;
    return days > MAX_BARS * 7 ? 'month' : 'week';
  });
  protected readonly changes = computed(() =>
    periodChanges(this.history.entries(), this.unit())
      .filter(({ start }) => start >= this.from())
      .slice(-MAX_BARS),
  );

  constructor() {
    // Eine installierte App bleibt oft tagelang offen. Der Zeitpunkt soll dann trotzdem stimmen,
    // eine selbst gewählte Angabe bleibt aber stehen.
    const refresh = () => {
      this.currentDay.set(today());
      const { date, time } = this.draft();
      if (date === this.suggested.date && time === this.suggested.time) {
        this.suggested = { date: today(), time: currentTime() };
        this.draft.update((draft) => ({ ...draft, ...this.suggested }));
      }
    };
    this.document.addEventListener('visibilitychange', refresh);
    inject(DestroyRef).onDestroy(() =>
      this.document.removeEventListener('visibilitychange', refresh),
    );
  }

  protected save(event: Event): void {
    event.preventDefault();
    this.form().markAsTouched();
    const { date, time, weight } = this.draft();
    const kg = parseDecimal(weight);
    if (this.form().invalid() || kg === null) {
      return;
    }
    this.history.add({ date, ...(time && { time }), weight: kg });
    this.suggested = { date: today(), time: currentTime() };
    this.draft.set({ ...this.suggested, weight: '' });
    this.form().reset();
    this.snackBar.open('Gewicht gespeichert.', undefined, { duration: 3000 });
  }

  protected remove(entry: WeightEntry): void {
    this.withUndo('Eintrag gelöscht.', () => this.history.remove(entry));
  }

  protected download(): void {
    // Das BOM sorgt dafür, dass Excel die Datei als UTF-8 erkennt.
    const blob = new Blob(['\uFEFF', toCsv(this.history.entries())], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = this.document.createElement('a');
    link.href = url;
    link.download = `gewichtsverlauf-${today()}.csv`;
    link.click();
    // Safari liest die Datei erst nach dem Klick.
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }

  protected async upload(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }
    const { entries, skipped } = parseCsv(await file.text());
    // Sonst löst dieselbe Datei beim nächsten Mal kein Ereignis aus.
    input.value = '';
    if (!entries.length) {
      this.snackBar.open('In der Datei wurden keine Einträge gefunden.', 'OK', { duration: 8000 });
      return;
    }
    const skippedText = skipped ? `, ${skipped} Zeilen übersprungen` : '';
    this.withUndo(`${entries.length} Einträge importiert${skippedText}.`, () =>
      this.history.add(...entries),
    );
  }

  private withUndo(message: string, action: () => void): void {
    const before: readonly WeightEntry[] = this.history.entries();
    action();
    this.snackBar
      .open(message, 'Rückgängig', { duration: 8000 })
      .onAction()
      .subscribe(() => this.history.replace(before));
  }
}
