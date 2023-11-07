import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import {
  DIVIDER,
  QUANTITY_FIRST_CHARS,
  QUANTITY_NEXT_CHARS,
} from 'src/app/constants/date-input.constants';
import { LeadToFourthStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-upload-certificate',
  templateUrl: './upload-certificate.component.html',
  styleUrls: ['./upload-certificate.component.scss'],
})
export class UploadCertificateComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>
  ) {}

  form!: FormGroup;
  sertificateName: string = 'ITVDN Certificate English teacher';
  showBlock: boolean = true;

  ngOnInit(): void {
    this.getForm();
  }

  checkBox() {
    this.showBlock = !this.showBlock;
  }

  getForm(): void {
    this.form = new FormGroup({
      name: new FormControl(null, [
        Validators.required,
        Validators.minLength(2),
      ]),
      description: new FormControl(null, [
        Validators.required,
        Validators.minLength(2),
      ]),
      issued: new FormControl(null, Validators.required),
      periodFrom: new FormControl(null, Validators.required),
      periodTo: new FormControl(null, Validators.required),
    });
  }

  addSpaces(event: Event) {
    let inputLenth = (event.target as HTMLInputElement).value.length;
    if (
      inputLenth === QUANTITY_FIRST_CHARS ||
      inputLenth === QUANTITY_NEXT_CHARS
    ) {
      (event.target as HTMLInputElement).value += DIVIDER;
    }
  }

  onSubmit(form: FormGroup): void {}

  leadToUploadSertificate() {
    this.store$.dispatch(new LeadToFourthStep());
    this.formSwichService.setFormTutor(TutorFormList.higherEducation);
  }
}
