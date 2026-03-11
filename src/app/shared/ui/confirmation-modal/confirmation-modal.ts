import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { Modal } from '../modal/modal';
import { ModalActions } from '../modal-actions/modal-actions';

@Component({
  selector: 'app-confirmation-modal',
  templateUrl: './confirmation-modal.html',
  styleUrl: './confirmation-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Modal, ModalActions],
})
export class ConfirmationModal {
  public open = model(false);
  public primaryText = input.required<string>();
  public primaryEmitter = output({ alias: 'primary' });
  public secondaryText = input<string>();
  public secondaryEmitter = output({ alias: 'secondary' });
  public heading = input.required<string>();
  public modalWidth = input<string>();
  public closable = input(true);
  public closeModalLabel = input<string>('Close modal');
  public closeEmitter = output();

  public onClose() {
    this.open.set(false);
    this.closeEmitter.emit();
  }

  public onPrimary() {
    this.primaryEmitter.emit();
  }

  public onSecondary() {
    this.onClose();
    this.secondaryEmitter.emit();
  }
}
