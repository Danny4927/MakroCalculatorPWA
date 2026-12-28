import {
  DestroyRef,
  Directive,
  ElementRef,
  Signal,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';

export interface Scale {
  readonly min: number;
  readonly max: number;
  readonly ticks: readonly number[];
}

/** Achse mit runden Schritten (1, 2 oder 5 × 10ⁿ), die alle Werte umschließt. */
export function niceScale(low: number, high: number, count = 4): Scale {
  const span = Math.max(high - low, 0.5);
  const rough = span / count;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 5, 10].map((factor) => factor * power).find((value) => value >= rough)!;
  const first = Math.floor(low / step + 1e-9);
  const last = Math.max(Math.ceil(high / step - 1e-9), first + 1);
  const ticks = Array.from({ length: last - first + 1 }, (_, index) =>
    // Rundet Fehler wie 0,30000000000000004 weg.
    Number(((first + index) * step).toFixed(6)),
  );
  return { min: ticks[0], max: ticks[ticks.length - 1], ticks };
}

/** Gemeinsames Verhalten der Diagramme: Breite messen, Punkt per Zeiger oder Pfeiltasten wählen. */
@Directive()
export abstract class ChartBase {
  protected readonly left = 40;
  protected readonly right = 12;
  protected readonly width = signal(640);
  protected readonly plotRight = computed(() => this.width() - this.right);

  /** x-Positionen aller Datenpunkte in Pixeln, aufsteigend */
  protected abstract readonly positions: Signal<readonly number[]>;

  private readonly selected = signal<number | null>(null);
  /** Index des hervorgehobenen Punkts */
  protected readonly active = computed(() => {
    const index = this.selected();
    return index !== null && index < this.positions().length ? index : null;
  });
  /** Hält die Infobox innerhalb des Diagramms. */
  protected readonly tooltipLeft = computed(() => {
    const half = 88;
    const x = this.positions()[this.active() ?? 0] ?? 0;
    return Math.min(Math.max(x, half), Math.max(this.width() - half, half));
  });

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof ResizeObserver === 'undefined') {
        return;
      }
      const observer = new ResizeObserver(([entry]) => {
        if (entry.contentRect.width > 0) {
          this.width.set(Math.round(entry.contentRect.width));
        }
      });
      observer.observe(host);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected onPointer(event: PointerEvent): void {
    const box = (event.currentTarget as Element).getBoundingClientRect();
    const x = event.clientX - box.left;
    const positions = this.positions();
    const nearest = positions.reduce(
      (best, position, index) =>
        Math.abs(position - x) < Math.abs(positions[best] - x) ? index : best,
      0,
    );
    this.selected.set(positions.length ? nearest : null);
  }

  /** Beim Antippen bleibt die Infobox stehen, mit der Maus verschwindet sie beim Verlassen. */
  protected onLeave(event: PointerEvent): void {
    if (event.pointerType === 'mouse') {
      this.clear();
    }
  }

  protected onKey(event: KeyboardEvent): void {
    const last = this.positions().length - 1;
    const current = this.active() ?? last;
    const target = {
      ArrowLeft: Math.max(current - 1, 0),
      ArrowRight: Math.min(current + 1, last),
      Home: 0,
      End: last,
    }[event.key];
    if (target !== undefined) {
      event.preventDefault();
      this.selected.set(target);
    } else if (event.key === 'Escape') {
      this.clear();
    }
  }

  protected onFocus(): void {
    if (this.active() === null) {
      this.selected.set(this.positions().length - 1);
    }
  }

  protected clear(): void {
    this.selected.set(null);
  }
}
