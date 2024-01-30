import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-edu-settings-valid',
  templateUrl: './edu-settings-valid.component.html',
  styleUrls: ['./edu-settings-valid.component.scss']
})
export class EduSettingsValidComponent {
  @Input() formValid!: any;
  @Input() controlValid!: any;
}
