import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  GetGuestResponse,
  RegisterGuestResponse,
  SaveSettingsPayload,
  SaveSettingsResponse,
} from './guest-api-client.types';
import { API_URL, GUEST_ID_HEADER, mapToGuest } from './guest-api-client.utils';

@Injectable({ providedIn: 'root' })
export class GuestApiClient {
  private readonly http = inject(HttpClient);

  public registerGuest() {
    return this.http.post<RegisterGuestResponse>(`${API_URL}/register`, null).pipe(mapToGuest());
  }

  public getGuestData(guestId: string) {
    return this.http
      .get<GetGuestResponse>(`${API_URL}/me`, {
        headers: {
          [GUEST_ID_HEADER]: guestId,
        },
      })
      .pipe(mapToGuest());
  }

  public saveSettings(guestId: string, payload: SaveSettingsPayload) {
    return this.http
      .put<SaveSettingsResponse>(`${API_URL}/settings`, payload, {
        headers: {
          [GUEST_ID_HEADER]: guestId,
        },
      })
      .pipe(mapToGuest());
  }
}
