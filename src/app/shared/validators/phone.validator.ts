import { AbstractControl, ValidatorFn, ValidationErrors, Validators } from '@angular/forms';

export function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const phoneNumber = control.value;

    if (Validators.required(control) !== null) {
      return { required: 'Field is required' };
    }

    const numericRegex = /^\+?\d+$/;

    if (!numericRegex.test(phoneNumber)) {
      return { formatError: 'Only numbers are allowed' };
    }

    const formatRegex = /^\+[0-9]{2,4}[0-9]{9,12}$/;

    if (!formatRegex.test(phoneNumber)) {
      return { formatError: 'Incorrect format, format should be like this +380670000000' };
    }

    return null;
  };
}