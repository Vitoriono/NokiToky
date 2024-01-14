import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-auth-validate',
  templateUrl: './auth-validate.component.html',
  styleUrls: ['./auth-validate.component.scss']
})
export class AuthValidateComponent {
  @Input() formValid!: any;
  @Input() controlValid!: any;
}
