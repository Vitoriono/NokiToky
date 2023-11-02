import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { LeadToThirdStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { selectProgressAxis } from 'src/app/reducers/change-template/change.selectors';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-upload-photo',
  templateUrl: './upload-photo.component.html',
  styleUrls: ['./upload-photo.component.scss'],
})
export class UploadPhotoComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>
    ){}

  ngOnInit() {}

    leadToUploadCertificate() {
    this.store$.dispatch(new LeadToThirdStep())
    this.formSwichService.setFormTutor(TutorFormList.uploadCertificate);
  }
}
