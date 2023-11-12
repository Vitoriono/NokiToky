import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import {
  QUANTITY_FIRST_CHARS,
  QUANTITY_NEXT_CHARS,
  DIVIDER,
} from 'src/app/constants/date-input.constants';
import { LeadToFifthStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { UploadFilesService } from 'src/app/services/upload-files.service';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-higher-education',
  templateUrl: './higher-education.component.html',
  styleUrls: ['./higher-education.component.scss'],
})
export class HigherEducationComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
    private uploadFilesService: UploadFilesService
  ) {}

  form!: FormGroup;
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
      degree: new FormControl(null, [Validators.required,Validators.minLength(2)]),
      specialization: new FormControl(null, Validators.required),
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

  convertDate(date: string){
    let convertedDate = date.split(" ".repeat(8))
                .map((x: string) => x.trim())
                .reverse()
                .join('-')
        return (+new Date(convertedDate) / 1000);
  }

  onSubmit(form: FormGroup): void {
    form.value.periodFrom = this.convertDate(form.value.periodFrom);
    form.value.periodTo =  this.convertDate(form.value.periodTo);

    this.uploadFilesService.form.append('education', JSON.stringify(form.value));

    this.store$.dispatch(new LeadToFifthStep());
    this.formSwichService.setFormTutor(TutorFormList.uploadVideo);
  }
}
