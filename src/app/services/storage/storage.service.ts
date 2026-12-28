import {
  DOCUMENT,
  DestroyRef,
  Injectable,
  Signal,
  WritableSignal,
  effect,
  inject,
  signal,
} from '@angular/core';

/** Legt Signale im localStorage ab. Die Daten verlassen den Browser nicht. */
@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly destroyRef = inject(DestroyRef);
  private readonly failed = signal(false);

  /** `true`, wenn der Browser das Speichern verweigert, z. B. weil der Platz fehlt. */
  readonly writeFailed: Signal<boolean> = this.failed;

  /**
   * Signal, das jede Änderung speichert und Änderungen aus anderen Tabs übernimmt.
   * `restore` bekommt den gelesenen Wert (`undefined`, wenn nichts Lesbares gespeichert ist)
   * und muss ihn prüfen.
   */
  persisted<T>(key: string, restore: (stored: unknown) => T): WritableSignal<T> {
    const value = signal(restore(this.read(key)));
    let known = value();

    // Erst bei einer Änderung schreiben, damit bloßes Öffnen nichts überschreibt.
    effect(() => {
      const current = value();
      if (current !== known) {
        known = current;
        this.write(key, current);
      }
    });

    const onStorage = (event: StorageEvent) => {
      // `key` ist null, wenn ein anderer Tab alles gelöscht hat.
      if (event.key === key || event.key === null) {
        known = restore(this.read(key));
        value.set(known);
      }
    };
    this.window?.addEventListener('storage', onStorage);
    this.destroyRef.onDestroy(() => this.window?.removeEventListener('storage', onStorage));

    return value;
  }

  private read(key: string): unknown {
    try {
      return JSON.parse(this.window?.localStorage.getItem(key) ?? 'null') ?? undefined;
    } catch {
      return undefined;
    }
  }

  private write(key: string, value: unknown): void {
    try {
      this.window?.localStorage.setItem(key, JSON.stringify(value));
      this.failed.set(false);
    } catch {
      this.failed.set(true);
    }
  }
}
