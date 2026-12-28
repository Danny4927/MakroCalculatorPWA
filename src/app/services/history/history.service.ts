import { Injectable, computed, inject } from '@angular/core';
import { WEIGHT_RANGE, formatDecimal } from '../../shared/decimal';
import { ProfileService } from '../profile/profile.service';
import { StorageService } from '../storage/storage.service';
import { WeightEntry, isValidDate, mergeEntries, movingAverage } from './history';

/** Behält nur lesbare Einträge, damit ein einzelner Fehler nicht den ganzen Verlauf kostet. */
function restoreEntries(stored: unknown): readonly WeightEntry[] {
  if (!Array.isArray(stored)) {
    return [];
  }
  const valid = stored.filter(
    (entry): entry is WeightEntry =>
      typeof entry?.date === 'string' &&
      isValidDate(entry.date) &&
      typeof entry.weight === 'number' &&
      entry.weight >= WEIGHT_RANGE.min &&
      entry.weight <= WEIGHT_RANGE.max,
  );
  return mergeEntries([], valid);
}

/** Gewichtsverlauf. Der neueste Eintrag wird zum Gewicht im Profil und damit in beiden Rechnern. */
@Injectable({ providedIn: 'root' })
export class HistoryService {
  private readonly profile = inject(ProfileService).profile;
  private readonly stored = inject(StorageService).persisted('makro.history', restoreEntries);

  /** Nach Datum aufsteigend */
  readonly entries = this.stored.asReadonly();
  readonly trend = computed(() => movingAverage(this.entries()));

  add(...added: WeightEntry[]): void {
    this.replace(mergeEntries(this.entries(), added));
  }

  remove(date: string): void {
    this.replace(this.entries().filter((entry) => entry.date !== date));
  }

  replace(entries: readonly WeightEntry[]): void {
    const before = this.entries().at(-1);
    const latest = entries.at(-1);
    this.stored.set(entries);
    if (latest && (latest.date !== before?.date || latest.weight !== before.weight)) {
      this.profile.update((profile) => ({ ...profile, weight: formatDecimal(latest.weight) }));
    }
  }
}
