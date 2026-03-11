import { computed, inject, Injectable, signal } from '@angular/core';
import { GuestService } from '../../auth/services/guest-service';

interface SetSettingsConfig {
  speed: number;
  rows: number;
  cols: number;
}

@Injectable({ providedIn: 'root' })
export class SettingsService {
  private readonly guestService = inject(GuestService);
  private _settingsModalOpen = signal(false);
  public readonly settingsModalOpen = this._settingsModalOpen.asReadonly();

  public rows = computed(() => this.guestService.guest()?.settings.rows ?? null);
  public cols = computed(() => this.guestService.guest()?.settings.cols ?? null);
  public speed = computed(() => this.guestService.guest()?.settings.speed ?? null);

  public openSettingsModal(): void {
    this._settingsModalOpen.set(true);
  }

  public closeSettingsModal(): void {
    this._settingsModalOpen.set(false);
  }

  public setSettings({ speed, rows, cols }: SetSettingsConfig) {
    return this.guestService.setSettings({ speed, rows, cols });
  }
}
