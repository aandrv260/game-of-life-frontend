import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CloseIcon } from '../icons/close-icon/close-icon';

@Component({
  selector: 'app-modal',
  imports: [CloseIcon],
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Modal {
  public open = input<boolean>(false);
  public heading = input<string>();
  public closeModalLabel = input<string>('Close modal');
  public modalWidth = input<string>();
  public closable = input<boolean>(true);
  public closeEmitter = output({ alias: 'close' });

  public onClose() {
    if (this.closable()) {
      this.closeEmitter.emit();
    }
  }
}
