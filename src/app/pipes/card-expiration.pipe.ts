import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cardExpirationPipe'
})
export class CardExpirationPipe implements PipeTransform {

  transform(value: string): string {

    const cleanedValue = value.replace(/\D/g, '');

    const expirationMonth = cleanedValue.slice(0, 2);

    const formattedMonth = (parseInt(expirationMonth, 10) >= 2 && parseInt(expirationMonth, 10) <= 9)
      ? '0' + expirationMonth
      : expirationMonth;

    const formattedValue = (cleanedValue.length > 2)
      ? `${formattedMonth} / ${cleanedValue.slice(2)}`
      : formattedMonth;

    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;

    if (parseInt(cleanedValue.slice(2, 4), 10) > currentYear || 
        (parseInt(cleanedValue.slice(2, 4), 10) === currentYear && parseInt(expirationMonth, 10) > currentMonth)) {
      return 'Invalid Date';
    }

    return formattedValue;
  }

}
