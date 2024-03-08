import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-education-validate',
  templateUrl: './education-validate.component.html',
  styleUrls: ['./education-validate.component.scss']
})
export class EducationValidateComponent {
  @Input() formArrayValid!: any;
  @Input() arrayControlValid!: any;
  @Input() formId!: any;
  @Input() controlValid!: any;
}
