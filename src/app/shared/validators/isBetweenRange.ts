import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

interface IsBetweenRangeConfig {
  min: number;
  max: number;
  errorCode: string;
  errorMessage: string;
}

/**
 * Checks if a number (or a number string) is between two min and max inclusive.
 * @returns
 */
export const isBetweenRange = ({
  min,
  max,
  errorCode,
  errorMessage,
}: IsBetweenRangeConfig): ValidatorFn => {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: unknown = control.value;

    const errors: ValidationErrors = {
      [errorCode]: { message: errorMessage },
    };

    if (value === '') {
      return errors;
    }

    const parsedValue = Number(value);

    if (parsedValue >= min && parsedValue <= max) {
      return null;
    }

    return errors;
  };
};
