import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, FormBuilder, FormArray } from '@angular/forms';
import { Store } from '@ngrx/store';
import { DIVIDER } from 'src/app/constants/tutor-registration.constants';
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
  forms!: FormGroup;
  dateMask = `00${DIVIDER}00${DIVIDER}0000`;
  lastFormId!: number;
  
  form = this.formBuilder.group({
    certificates: this.formBuilder.array([])
  });
  
  get certificates(){
    return this.form.controls['certificates'] as FormArray;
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

    this.lastFormId = this.certificates.length - 1;
  }

  setFormValue() {
    let formLocalStorage = JSON.parse(localStorage.getItem('certificates') || 'null');

    if(formLocalStorage !== null) {
      for(let i = 0; i < formLocalStorage.certificates.length; i++) {
        this.addCertificates();
      }

      formLocalStorage.certificates?.find((elem: any) => {
        elem.start = this.teacherRegistrationService.formateDateForShow(elem.start)
        elem.finish = this.teacherRegistrationService.formateDateForShow(elem.finish)
      });
      
      this.form.setValue({
        certificates: formLocalStorage.certificates
      })
      
    } else {
      this.addCertificates();
    }
  }

  ngOnInit(): void {
    this.setFormValue();
  }

  hideForm() {
    this.certificates.removeAt(this.lastFormId);
    this.lastFormId--;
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
            base64Content: converted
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
