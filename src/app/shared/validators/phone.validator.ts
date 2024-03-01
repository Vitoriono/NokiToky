import { AbstractControl, ValidatorFn, ValidationErrors, Validators } from '@angular/forms';

export function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const phoneNumber = control.value;

    if (Validators.required(control) !== null) {
      return { required: 'VALIDATE_MESSAGES.REQUIRED' };
    }

    const numericRegex = /^\s*\d[\s\-\d]*\s*$/

    if (!numericRegex.test(phoneNumber)) {
      return { formatError: 'VALIDATE_MESSAGES.ONLY_NUMBERS' };
    }

    const formatRegex = /^[\d -]{9,13}$/;

    if (!formatRegex.test(phoneNumber)) {
      return { formatError: 'VALIDATE_MESSAGES.INCORRECT_PHONE' };
    }

    return null;
  };
}