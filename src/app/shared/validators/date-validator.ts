import { AbstractControl, ValidationErrors } from '@angular/forms';

const formateDate = function (date: string) {
  let formatedDate = date
    .split(' '.repeat(8))
    .map((x: string) => x.trim())
    .reverse()
    .join('-');
  return new Date(formatedDate);
};

export class dateValidator {
  static dateValid(
    control: AbstractControl
  ): { [key: string]: unknown } | null {
    let value = formateDate(control.value);

    if (!(value instanceof Date) || isNaN(+value)) {
      return { "dateValidator": { value: 'Date is the incorrect!' } };
    } else if (value > new Date()) {
      return { "dateValidator": { value: 'Date in the future!' } };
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

  return formateDate(startDate!.value) > formateDate(finishDate!.value)
    ? { "rangeValidate": { value: 'Unexpected date range!' }}
    : null;
}
