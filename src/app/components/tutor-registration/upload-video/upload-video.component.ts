import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { LeadToSixStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-upload-video',
  templateUrl: './upload-video.component.html',
  styleUrls: ['./upload-video.component.scss'],
})
export class UploadVideoComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>
  ) {}

  form!: FormGroup;
  
  ngOnInit(): void {
    this.getForm();
  }

  getForm(): void {
    this.form = new FormGroup({
      description: new FormControl(null, [
        Validators.required,
        Validators.minLength(2),
      ]),
    });
  }

  onSubmit(form: FormGroup): void {}

  leadToUploadCertificate() {
    this.store$.dispatch(new LeadToSixStep());
    this.formSwichService.setFormTutor(TutorFormList.availability);
  }
}
