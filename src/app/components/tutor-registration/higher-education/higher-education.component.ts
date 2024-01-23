import { Component } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Store } from '@ngrx/store';
import { DIVIDER } from 'src/app/constants/tutor-registration.constants';
import { LeadToFifthStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import {
  dateValidator,
  groupValidator,
} from 'src/app/shared/validators/date-validator';

@Component({
  selector: 'app-higher-education',
  templateUrl: './higher-education.component.html',
  styleUrls: ['./higher-education.component.scss'],
})
export class HigherEducationComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
    private teacherRegistrationService: TeacherRegistrationService,
    private formBuilder: FormBuilder
  ) {}

  showBlock: boolean = true;
  disabled: boolean = false;
  forms!: FormGroup;
  dateMask = `00${DIVIDER}00${DIVIDER}0000`;
  lastFormId!: number;
  
  form = this.formBuilder.group({
    educations: this.formBuilder.array([]),
  });

  get educations() {
    return this.form.controls['educations'] as FormArray;
  }

  addEducation() {
    this.forms = this.formBuilder.group({
        university: new FormControl('', [Validators.required, Validators.minLength(2)]),
        degree: new FormControl('', [Validators.required, Validators.minLength(2)]),
        specialty: new FormControl('', [Validators.required, Validators.minLength(2)]),
        start: new FormControl('', [Validators.required, dateValidator.dateValid ]),
        finish: new FormControl('', [Validators.required, dateValidator.dateValid ]),
      },
      { validators: groupValidator }
    );
    this.educations.push(this.forms);

    this.lastFormId = this.educations.length - 1;
  }

  setFormValue() {
    let formLocalStorage = JSON.parse(localStorage.getItem('educations') || 'null');

    if(formLocalStorage !== null) {
      for(let i = 0; i < formLocalStorage.educations.length; i++) {
        this.addEducation();
      }

      formLocalStorage.educations?.find((elem: any) => {
        elem.start = this.teacherRegistrationService.formateDateForShow(elem.start)
        elem.finish = this.teacherRegistrationService.formateDateForShow(elem.finish)
      });
      
      this.form.setValue({
        educations: formLocalStorage.educations
      })
      
    } else {
      this.addEducation();
    }
  }

  ngOnInit(): void {
    this.setFormValue()
  }

  hideForm() {
    this.educations.removeAt(this.lastFormId);
    this.lastFormId--;
  }

  checkBox() {
    this.showBlock = !this.showBlock;
  }

  backToPrevious() {
    this.formSwichService.setFormTutor(TutorFormList.uploadCertificate);
  }

  onSubmit(form: FormGroup): void {

    form.value.educations.find((elem: any) => {
      elem.start = this.teacherRegistrationService.formateDate(elem.start);
      elem.finish = this.teacherRegistrationService.formateDate(elem.finish);
    });

    if (this.showBlock)
      localStorage.setItem('educations', JSON.stringify(form.value));

    this.store$.dispatch(new LeadToFifthStep());
    this.formSwichService.setFormTutor(TutorFormList.uploadVideo);
  }
}
