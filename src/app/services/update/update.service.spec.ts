import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SwUpdate, VersionEvent } from '@angular/service-worker';
import { Subject } from 'rxjs';
import { UpdateService } from './update.service';

describe('UpdateService', () => {
  it('lädt erst neu, wenn eine neue Version bereit ist und bestätigt wird', () => {
    const versionUpdates = new Subject<VersionEvent>();
    const action = new Subject<void>();
    const open = vi.fn(() => ({ onAction: () => action }));
    const reload = vi.fn();
    TestBed.configureTestingModule({
      providers: [
        { provide: SwUpdate, useValue: { versionUpdates } },
        { provide: MatSnackBar, useValue: { open } },
        { provide: DOCUMENT, useValue: { location: { reload }, querySelectorAll: () => [] } },
      ],
    });
    TestBed.inject(UpdateService).watch();

    versionUpdates.next({ type: 'VERSION_DETECTED', version: { hash: 'b' } });
    expect(open).not.toHaveBeenCalled();

    versionUpdates.next({
      type: 'VERSION_READY',
      currentVersion: { hash: 'a' },
      latestVersion: { hash: 'b' },
    });
    expect(open).toHaveBeenCalledOnce();
    expect(reload).not.toHaveBeenCalled();

    action.next();
    expect(reload).toHaveBeenCalledOnce();
  });
});
