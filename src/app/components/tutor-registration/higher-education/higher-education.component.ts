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
  
  form = this.formBuilder.group({
    educations: this.formBuilder.array([]),
  });

  get educations() {
    return this.form.controls['educations'] as FormArray;
  }

  maskOfDate(){
    setTimeout(() => {
      for (const elem of document.querySelectorAll('#dd-mm-yyyy')) {
      
        const val: any = elem.getAttribute('id'),
              pattern = val.replace(/-/g, DIVIDER),
              slots = new Set((elem as HTMLInputElement).dataset['slots'] || '_'),
              prev = ((j) => Array.from(pattern, (item, i) => (slots.has(item as string) ? (j = i + 1) : j)))(0),
              first = [...pattern].findIndex((item) => slots.has(item)),
              accept = new RegExp((elem as HTMLInputElement).dataset['accept'] || '\\d', 'g'),

        clean = (input: any) => {
          input = input.match(accept) || [];
          return Array.from(pattern, (item) =>
            input[0] === item || slots.has(item as string) ? input.shift() || item : item
          );
        },

        format = () => {
          const [i, j] = [(elem as HTMLInputElement).selectionStart, (elem as HTMLInputElement).selectionEnd ]
                .map((i) => { i = clean((elem as HTMLInputElement).value.slice(0, i as number))
                  .findIndex((item) => slots.has(item));
                    return i < 0 ? prev[prev.length - 1] : back ? prev[i - 1] || first : i;
                });

          (elem as HTMLInputElement).value = clean((elem as HTMLInputElement).value).join(``);
          let repl = (elem as HTMLInputElement).value.toString();
        
          if ((elem as HTMLInputElement).value !== '') {
            (elem as HTMLInputElement).value = repl.replace(/[A-Za-zА-Яа-яЁё]/g, '');
          }
          (elem as HTMLInputElement).setSelectionRange(i, j);
          back = false;
        };

        let back = false;
        elem.addEventListener('keydown', (e) => (back = (e as any).key === 'Backspace'));
        elem.addEventListener('input', format);
        elem.addEventListener('focus', format);
        elem.addEventListener( 'blur', () => (elem as HTMLInputElement).value === pattern && ((elem as HTMLInputElement).value = ''));
      }
    }, 200)
  }

  addEducation() {
    this.forms = this.formBuilder.group({
        university: new FormControl('', [Validators.required, Validators.minLength(2)]),
        degree: new FormControl('', [Validators.required, Validators.minLength(2)]),
        specialty: new FormControl('', [Validators.required, Validators.minLength(2)]),
        start: new FormControl('', [Validators.required, Validators.minLength(30), dateValidator.dateValid ]),
        finish: new FormControl('', [Validators.required, Validators.minLength(30), dateValidator.dateValid ]),
      },
      { validators: groupValidator }
    );
    this.educations.push(this.forms);
    this.maskOfDate();
  }

  ngOnInit(): void {
    this.addEducation();
  }

  checkBox() {
    this.showBlock = !this.showBlock;
  }

  backToPrevious() {
    this.formSwichService.setFormTutor(TutorFormList.uploadCertificate);
  }

  onSubmit(form: FormGroup): void {
    console.log(form);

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
