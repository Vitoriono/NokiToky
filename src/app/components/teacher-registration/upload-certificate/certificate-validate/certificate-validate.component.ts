import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-certificate-validate',
  templateUrl: './certificate-validate.component.html',
  styleUrls: ['./certificate-validate.component.scss']
})
export class CertificateValidateComponent {
  @Input() formArrayValid!: any;
  @Input() arrayControlValid!: any;
  @Input() formId!: any;
  @Input() controlValid!: any;
}
