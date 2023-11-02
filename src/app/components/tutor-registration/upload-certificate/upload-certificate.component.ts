import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AuthService } from 'src/app/auth-module/auth.service';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-upload-certificate',
  templateUrl: './upload-certificate.component.html',
  styleUrls: ['./upload-certificate.component.scss']
})
export class UploadCertificateComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>
  ) {}

  form!: FormGroup;
  sertificateName: string  = 'ITVDN Certificate English teacher';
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
      name: new FormControl(null, [Validators.required, Validators.minLength(2)]),
      description: new FormControl(null, [Validators.required, Validators.minLength(2)]),
      issued: new FormControl(null, Validators.required),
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
