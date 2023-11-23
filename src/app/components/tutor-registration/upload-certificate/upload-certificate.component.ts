import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormGroup, FormControl, Validators, FormBuilder, FormArray } from '@angular/forms';
import { Store } from '@ngrx/store';
import { fromEvent } from 'rxjs';
import {
  DIVIDER,
  QUANTITY_FIRST_CHARS,
  QUANTITY_NEXT_CHARS,
} from 'src/app/constants/date-input.constants';
import { LeadToFourthStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { UploadFilesService } from 'src/app/services/upload-files.service';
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
    private store$: Store<ChangeState>,
    private uploadFilesService: UploadFilesService,
    private formBuilder: FormBuilder
  ) {}

  showBlock: boolean = false;
  disabled: boolean = false;
  forms!: FormGroup 
  
  form = this.formBuilder.group({
    certificates: this.formBuilder.array([])
  });
  
  get certificates(){
    return this.form.controls['certificates'] as FormArray;
  }

  addCertificates(){
   this.forms = this.formBuilder.group({
        sertificateName: new FormControl ('',[Validators.required, Validators.minLength(2)]),
        description: new FormControl ('',[Validators.required, Validators.minLength(2)]),
        issued: new FormControl ('',[Validators.required, Validators.minLength(2)]),
        periodFrom: new FormControl ('',[Validators.required, Validators.minLength(2)]),
        periodTo: new FormControl ('',[Validators.required, Validators.minLength(2)]),
        certificateFile: new FormGroup ({
          fileName: new FormControl (null,Validators.required),
          base64Content: new FormControl (null,Validators.required),
        }),
    });
    this.certificates.push(this.forms);
  }


  ngOnInit(): void {
    this.addCertificates();
  }

  checkBox() {
    this.showBlock = !this.showBlock;
    // this.disabled = false;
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

  handlingPick(index: any): void {
    const element: HTMLElement | null = document.getElementById(`file_${index}`);
      element?.click()
  }

  onFilePicked(event: Event){
    let target = event?.target as HTMLInputElement;
    let file = (target.files! as FileList)[0];

    this.uploadFilesService.fromBlobToBase64(file)
        .subscribe(converted => {
          this.forms.controls['certificateFile'].setValue({
            fileName:  file.name.replace(/\.[^/.]+$/, ""),
            base64Content: converted,
          })
        });
  }

  deleteFile(index: number){
    (this.form.value.certificates![index] as any)
      .certificateFile.fileName = null;
    (this.form.value.certificates![index] as any)
      .certificateFile.base64Content = null;
  }



  onSubmit(form: FormGroup): void {
    form.value.certificates.find((elem: any) => {
      elem.periodFrom = this.uploadFilesService.formateDate(elem.periodFrom)
      elem.periodTo = this.uploadFilesService.formateDate(elem.periodTo)
    });
  


    if (form.valid) {
     this.disabled = false;
      
    } else {
      this.disabled = true;
    }
      
    this.store$.dispatch(new LeadToFourthStep());
    this.formSwichService.setFormTutor(TutorFormList.higherEducation);

      console.log(form.value);
  }

}
