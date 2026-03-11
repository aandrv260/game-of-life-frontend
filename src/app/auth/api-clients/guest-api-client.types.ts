import { ApiResponse } from '../../shared/types/api.types';

export interface SaveSettingsPayload {
  speed: number;
  rows: number;
  cols: number;
}

interface GuestData {
  id: string;
  settings: {
    rows: number;
    cols: number;
    speed: number;
  };
}

export type RegisterGuestResponse = ApiResponse<GuestData>;
export type GetGuestResponse = ApiResponse<GuestData>;
export type SaveSettingsResponse = ApiResponse<GuestData>;
export type GuestResponse = RegisterGuestResponse | GetGuestResponse | SaveSettingsResponse;
