import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Input } from '../../../shared/ui/input/input';
import { BoardService } from '../../../game/services/board/board-service';
import { SettingsGroup } from '../settings-group/settings-group';
import { Modal } from '../../../shared/ui/modal/modal';
import { SettingsService } from '../../services/settings-service';
import { createSettingsForm } from './createSettingsForm';
import { ModalActions } from '../../../shared/ui/modal-actions/modal-actions';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.html',
  styleUrl: './settings.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, Input, SettingsGroup, Modal, ModalActions],
})
export class Settings {
  private boardService = inject(BoardService);
  private settingsService = inject(SettingsService);
  public settingsModalOpen = this.settingsService.settingsModalOpen;
  public settingsForm = createSettingsForm();
  private _loading = signal(false);
  public loading = this._loading.asReadonly();

  public onCloseModal(): void {
    this.settingsService.closeSettingsModal();
  }

  public onApply(): void {
    if (this.settingsForm.group.invalid) {
      this.settingsForm.group.markAllAsTouched();
      return;
    }

    const { speed, rows, cols } = this.settingsForm.group.getRawValue();

    this._loading.set(true);

    this.settingsService
      .setSettings({
        speed: speed as number,
        rows: rows as number,
        cols: cols as number,
      })
      .pipe(finalize(() => this._loading.set(false)))
      .subscribe(() => {
        this.settingsService.closeSettingsModal();
        this.boardService.reset();
      });
  }
}
