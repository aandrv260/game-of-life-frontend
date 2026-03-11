export interface GuestSettings {
  rows: number;
  cols: number;
  speed: number;
}

export interface Guest {
  id: string;
  settings: GuestSettings;
}
