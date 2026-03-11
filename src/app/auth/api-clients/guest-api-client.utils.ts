import { map, OperatorFunction } from 'rxjs';
import { GuestResponse } from './guest-api-client.types';
import { Guest } from '../domain/Guest';
import { environment } from '../../../environments/environment';

export const API_URL = `${environment.API_URL}/guests`;
export const GUEST_ID_HEADER = 'X-Guest-ID';

export const mapToGuest = <T extends GuestResponse>(): OperatorFunction<T, Guest> =>
  map((response) => ({
    id: response.data.id,
    settings: response.data.settings,
  }));
