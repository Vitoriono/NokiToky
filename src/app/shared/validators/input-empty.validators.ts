import { AbstractControl, ValidatorFn, ValidationErrors } from '@angular/forms';

export function inputEmptyValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    if (!value) {
      return { required: 'Field is required' };
    }

    return null;
  };
}