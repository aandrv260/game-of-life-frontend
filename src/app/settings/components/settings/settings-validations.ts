import { FormControl, ValidatorFn } from '@angular/forms';
import { isBetweenRange } from '../../../shared/validators/isBetweenRange';

export interface SettingsForm {
  speed: FormControl<number | null>;
  rows: FormControl<number | null>;
  cols: FormControl<number | null>;
}

export type SettingsFormFieldName = keyof SettingsForm;

export const fieldErrorKey = {
  speed: 'invalidSpeed',
  cols: 'invalidCols',
  rows: 'invalidRows',
} as const satisfies Record<keyof SettingsForm, string>;

export const speedValidator: ValidatorFn = isBetweenRange({
  min: 50,
  max: 500,
  errorCode: fieldErrorKey.speed,
  errorMessage: 'Speed must be between 10 and 500.',
});

export const rowsValidator: ValidatorFn = isBetweenRange({
  min: 40,
  max: 200,
  errorCode: fieldErrorKey.rows,
  errorMessage: 'Rows must be between 40 and 200.',
});

export const colsValidator: ValidatorFn = isBetweenRange({
  min: 40,
  max: 200,
  errorCode: fieldErrorKey.cols,
  errorMessage: 'Cols must be between 40 and 200.',
});
