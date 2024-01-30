import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-certif-settings-valid',
  templateUrl: './certif-settings-valid.component.html',
  styleUrls: ['./certif-settings-valid.component.scss']
})
export class CertifSettingsValidComponent {
  @Input() formValid!: any;
  @Input() controlValid!: any;
}
