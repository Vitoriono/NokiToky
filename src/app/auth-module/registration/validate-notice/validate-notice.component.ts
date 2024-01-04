import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-validate-notice',
  templateUrl: './validate-notice.component.html',
  styleUrls: ['./validate-notice.component.scss'],
})
export class ValidateNotice {
  constructor() {}

  @Input() formValid!: any;
  @Input() controlValid!: any;
} 