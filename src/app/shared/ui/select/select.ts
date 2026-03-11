import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface SelectOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-select',
  templateUrl: './select.html',
  styleUrl: './select.scss',
  imports: [FormsModule],
})
export class Select {
  public options = input.required<SelectOption[]>();
  public disabled = input(false);
  public value = model<string>();
}
