import { DOCUMENT, DestroyRef, Injectable, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SwUpdate } from '@angular/service-worker';
import { filter, switchMap } from 'rxjs';

/** Bietet ein Neuladen an, sobald der Service Worker eine neue Version geladen hat. */
@Injectable({ providedIn: 'root' })
export class UpdateService {
  private readonly updates = inject(SwUpdate);
  private readonly snackBar = inject(MatSnackBar);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  watch(): void {
    this.updates.versionUpdates
      .pipe(
        filter((event) => event.type === 'VERSION_READY'),
        switchMap(() =>
          this.snackBar.open('Eine neue Version ist verfügbar.', 'Neu laden').onAction(),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.document.location.reload());
  }
}
