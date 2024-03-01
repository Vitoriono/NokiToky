import { AbstractControl } from '@angular/forms';

export class eMailValidator {
  static email(control: AbstractControl): { [key: string]: unknown } | null {
    let emailPattern =
      /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    let value = control.value;
    let result = emailPattern.test(value);
    if (result) {
      return null;
    } else {
      return { "emailIncorrect": { value: 'VALIDATE_MESSAGES.INCORRECT_EMAIL' }};
    }
  }
}
