import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, FormBuilder, FormArray } from '@angular/forms';
import { Store } from '@ngrx/store';
import {
  DIVIDER,
  QUANTITY_FIRST_CHARS,
  QUANTITY_NEXT_CHARS,
} from 'src/app/constants/tutor-registration.constants';
import { LeadToFourthStep, LeadToSecondStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { dateValidator, groupValidator } from 'src/app/shared/validators/date-validator';

@Component({
  selector: 'app-upload-certificate',
  templateUrl: './upload-certificate.component.html',
  styleUrls: ['./upload-certificate.component.scss'],
})
export class UploadCertificateComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
    private teacherRegistrationService: TeacherRegistrationService,
    private formBuilder: FormBuilder
  ) {}

  showBlock: boolean = false;
  forms!: FormGroup
  
  form = this.formBuilder.group({
    certificates: this.formBuilder.array([])
  });
  
  get certificates(){
    return this.form.controls['certificates'] as FormArray;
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

  addCertificates(){
   this.forms = this.formBuilder.group({
        name: new FormControl ('',[Validators.required, Validators.minLength(2)]),
        description: new FormControl ('',[Validators.required, Validators.minLength(2)]),
        authority: new FormControl ('',[Validators.required, Validators.minLength(2)]),
        start: new FormControl ('',[Validators.required, dateValidator.dateValid]),
        finish: new FormControl ('',[Validators.required, dateValidator.dateValid]),
        certificateFile: new FormGroup ({
          fileName: new FormControl (null,Validators.required),
          base64Content: new FormControl (null,Validators.required),
        }),
    }, {validators: groupValidator});
    this.certificates.push(this.forms);
    this.maskOfDate();
  }

  ngOnInit(): void {
    this.addCertificates();
  }

  checkBox() {
    this.showBlock = !this.showBlock;
  }

  handlingPick(index: any): void {
    const element: HTMLElement | null = document.getElementById(`file_${index}`);
      element?.click()
  }

  onFilePicked(event: Event){
    let target = event?.target as HTMLInputElement;
    let file = (target.files! as FileList)[0];

    this.teacherRegistrationService.fromBlobToBase64(file)
        .subscribe(converted => {
          this.forms.controls['certificateFile'].setValue({
            fileName:  file.name,
            base64Content: converted.split(",").slice(1).join(","),
          })
        });
  }

  deleteFile(index: number){
    (this.form.value.certificates![index] as any)
      .certificateFile.fileName = null;
    (this.form.value.certificates![index] as any)
      .certificateFile.base64Content = null;
  }

  backToPrevious() {
    this.formSwichService.setFormTutor(TutorFormList.uploadPhoto);
  }

  onSubmit(form: FormGroup): void {

    form.value.certificates.find((elem: any) => {
      elem.start = this.teacherRegistrationService.formateDate(elem.start)
      elem.finish = this.teacherRegistrationService.formateDate(elem.finish)
    });

    if(!this.showBlock)
    localStorage.setItem('certificates', JSON.stringify(form.value));

    this.store$.dispatch(new LeadToFourthStep());
    this.formSwichService.setFormTutor(TutorFormList.higherEducation);
  }
}
