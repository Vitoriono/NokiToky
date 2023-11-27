import { AbstractControl } from '@angular/forms';

export class MoreThanZero {
  static priceValid(control: AbstractControl): { [key: string]: unknown } | null {
    let pricePattern =
      /^[1-9]\d*$/;
    let value = control.value;
    let result = pricePattern.test(value);
    if (result) {
      return null;
    } else {
      return { emailIncorrect: { value } };
    }
  }
}