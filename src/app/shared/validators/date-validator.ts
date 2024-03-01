import { AbstractControl, ValidationErrors } from '@angular/forms';

const validFormatDate = function (date: string) {
  let formatedDate = `${date.slice(-4)}-${date.slice(2, 4)}-${date.slice(0, 2)}`
  return new Date(formatedDate);
};

export class dateValidator {
  static dateValid(
    control: AbstractControl
  ): { [key: string]: unknown } | null {
    let value = validFormatDate(control.value);

    if (!(value instanceof Date) || isNaN(+value)) {
      return { "dateValidator": { value: 'VALIDATE_MESSAGES.INCORRECT_DATE' }};
    } else if (value > new Date()) {
      return { "dateValidator": { value: 'VALIDATE_MESSAGES.FUTURE_DATE' }};
    } else {
      return null;
    }
  }
}

export function groupValidator(
  group: AbstractControl
): ValidationErrors | null {
  const startDate = group.get('start');
  const finishDate = group.get('finish');

  return validFormatDate(startDate!.value) >= validFormatDate(finishDate!.value)
    ? { "rangeValidate": { value: 'VALIDATE_MESSAGES.UNEXPECTED_RANGE' }}
    : null;
}
