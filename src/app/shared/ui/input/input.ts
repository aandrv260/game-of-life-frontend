import { ChangeDetectionStrategy, Component, computed, forwardRef, input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-input',
  templateUrl: './input.html',
  styleUrl: './input.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Input),
      multi: true,
    },
  ],
})
export class Input implements ControlValueAccessor {
  public label = input<string>();
  public inputId = input<string>();
  public type = input<string>('text');
  public placeholder = input<string>('');
  public hint = input<string>();
  public errorMessage = input<string>();
  public min = input<number>();
  public max = input<number>();

  public value: string | number = '';
  public disabled = false;

  public hasError = computed(() => Boolean(this.errorMessage()));

  private onChange: (value: string | number | null) => void = () => {};
  private onTouched: () => void = () => {};

  public writeValue(value: string | number | null): void {
    this.value = value ?? '';
  }

  public registerOnChange(fn: (value: string | number | null) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  public onValueInput(event: Event): void {
    const inputValue = (event.target as HTMLInputElement).value;

    if (this.type() === 'number') {
      if (inputValue === '') {
        this.value = '';
        this.onChange(null);
        return;
      }

      const numericValue = Number(inputValue);
      this.value = Number.isNaN(numericValue) ? '' : numericValue;
      this.onChange(Number.isNaN(numericValue) ? null : numericValue);
      return;
    }

    this.value = inputValue;
    this.onChange(inputValue);
  }

  public onInputBlur(): void {
    this.onTouched();
  }
}
