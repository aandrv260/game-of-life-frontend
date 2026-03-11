import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Button } from '../button/button';
import { ButtonType } from '../button/button.utils';

@Component({
  selector: 'app-modal-actions',
  templateUrl: './modal-actions.html',
  styleUrl: './modal-actions.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button],
})
export class ModalActions {
  public primaryText = input.required<string>();
  public primaryDisabled = input(false);
  public primaryType = input<ButtonType>('button');
  public secondaryText = input<string>();
  public primaryEmitter = output({ alias: 'primary' });
  public secondaryEmitter = output({ alias: 'secondary' });
}
