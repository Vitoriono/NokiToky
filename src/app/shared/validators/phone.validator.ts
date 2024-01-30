import { AbstractControl, ValidatorFn, ValidationErrors, Validators } from '@angular/forms';

export function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const phoneNumber = control.value;

    if (Validators.required(control) !== null) {
      return { required: 'Field is required' };
    }

    const numericRegex = /^\s*\d[\s\-\d]*\s*$/

    if (!numericRegex.test(phoneNumber)) {
      return { formatError: 'Only numbers are allowed' };
    }

    const formatRegex = /^[\d -]{9,13}$/;

    if (!formatRegex.test(phoneNumber)) {
      return { formatError: 'Incorrect format, format should be like this +380670000000' };
    }

    return null;
  };
}