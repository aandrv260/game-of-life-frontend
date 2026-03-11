import { Component, computed, input } from '@angular/core';
import { ButtonType, ButtonVariant, VARIANT_CLASS_NAMES } from './button.utils';

@Component({
  selector: 'app-button',
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  public variant = input<ButtonVariant>('full');
  public variantClassName = computed(() => VARIANT_CLASS_NAMES[this.variant()]);
  public disabled = input(false);
  public buttonType = input<ButtonType>('button');
}
