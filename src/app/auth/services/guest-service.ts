import { inject, Injectable, signal } from '@angular/core';
import { GuestApiClient } from '../api-clients/guest-api-client';
import { Guest, GuestSettings } from '../domain/Guest';
import { Observable, of, switchMap, tap, throwError } from 'rxjs';
import { BrowserStorage } from './browser-storage';
import { GUST_ID_STORAGE_KEY } from './guest-service.utils';

@Injectable({ providedIn: 'root' })
export class GuestService {
  private guestApiClient = inject(GuestApiClient);
  private browserStorage = inject(BrowserStorage);
  private _guest = signal<Guest | null>(null);
  public guest = this._guest.asReadonly();

  public init(): Observable<Guest> {
    const guestId = this.getGuestIdFromBrowserStorage();

    return of(guestId).pipe(
      switchMap((id) => {
        if (id) {
          return this.guestApiClient.getGuestData(id);
        }

        return this.guestApiClient.registerGuest();
      }),

      tap((guest) => this._guest.set(guest)),
      tap((guest) => this.saveGuestIdToBrowserStorage(guest.id)),
    );
  }

  public setSettings(settings: GuestSettings): Observable<Guest> {
    const guestId = this._guest()?.id;

    return of(guestId).pipe(
      switchMap((id) => {
        if (!id) {
          return throwError(() => new Error('Guest does not exist! Cannot update settings!'));
        }

        return this.guestApiClient.saveSettings(id, settings);
      }),

      tap((guest) => this._guest.set(guest)),
    );
  }

  private getGuestIdFromBrowserStorage(): string | null {
    return this.browserStorage.getItem(GUST_ID_STORAGE_KEY);
  }

  private saveGuestIdToBrowserStorage(guestId: string): void {
    this.browserStorage.setItem(GUST_ID_STORAGE_KEY, guestId);
  }
}
