import { computed, effect, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import {
  colsValidator,
  fieldErrorKey,
  rowsValidator,
  SettingsForm,
  SettingsFormFieldName,
  speedValidator,
} from './settings-validations';
import { SettingsService } from '../../services/settings-service';

export const createSettingsForm = () => {
  const settingsService = inject(SettingsService);

  const settingsForm = new FormGroup<SettingsForm>({
    speed: new FormControl(settingsService.speed(), {
      validators: [Validators.required, speedValidator],
    }),

    rows: new FormControl(settingsService.rows(), {
      validators: [Validators.required, rowsValidator],
    }),

    cols: new FormControl(settingsService.cols(), {
      validators: [Validators.required, colsValidator],
    }),
  });

  const getErrorMessage = (field: SettingsFormFieldName): string | undefined => {
    const control = settingsForm.get(field);

    if (control?.hasError('required')) {
      return 'Required.';
    }

    const errorCode = fieldErrorKey[field];
    return control?.errors?.[errorCode]?.message || undefined;
  };

  const isFormInvalid = (): boolean => {
    return settingsForm.invalid;
  };

  effect(() => {
    settingsForm.reset({
      speed: settingsService.speed(),
      cols: settingsService.cols(),
      rows: settingsService.rows(),
    });
  });

  return { group: settingsForm, isFormInvalid, getErrorMessage };
};
