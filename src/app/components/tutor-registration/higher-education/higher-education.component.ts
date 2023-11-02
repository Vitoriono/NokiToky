import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-higher-education',
  templateUrl: './higher-education.component.html',
  styleUrls: ['./higher-education.component.scss']
})
export class HigherEducationComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>
  ) {}

  form!: FormGroup;
  disabled: boolean = false;
  showBlock: boolean = true;

  ngOnInit(): void {
    this.getForm();
  }

  checkBox() {
    this.showBlock = !this.showBlock;
  }

  getForm(): void {
    this.form = new FormGroup({
      university: new FormControl(null, [Validators.required, Validators.minLength(2)]),
      degree: new FormControl(null, [Validators.required, Validators.minLength(2)]),
      specialization: new FormControl(null, Validators.required),
      periodFrom: new FormControl(null,  Validators.required),
      periodTo: new FormControl(null,  Validators.required)
    });
  }

  onSubmit(form: FormGroup): void {}

  
  // leadToUploadPhoto() {
  //   this.store$.dispatch(new LeadToSecondStep())
  //   this.formSwichService.setFormTutor(TutorFormList.uploadPhoto);
  // }
}
