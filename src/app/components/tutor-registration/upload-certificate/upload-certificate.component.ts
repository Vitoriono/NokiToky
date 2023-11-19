import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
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
    private uploadFilesService: UploadFilesService
  ) {}

  @ViewChild('file', {static: true}) input!: ElementRef;
  form!: FormGroup;
  sertificateName: string = '';
  showBlock: boolean = true;
  savedFile!: File | undefined;

  ngOnInit(): void {
    this.getForm();
    this.setDescription();
  }

  checkBox() {
    this.showBlock = !this.showBlock;
  }

  getForm(): void {
    this.form = new FormGroup({
      sertificateName: new FormControl(null, [Validators.required, Validators.minLength(2)]),
      description: new FormControl(null, [Validators.required, Validators.minLength(2)]),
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

  private get fileInput(): HTMLInputElement {
    return this.input.nativeElement;
  }

  handlingPick(): void {
    this.input.nativeElement.click();
    console.log(this.sertificateName);
  }

  setDescription(){
    return fromEvent(this.fileInput, 'change')
      .subscribe( event => {
        let target = event?.target as HTMLInputElement;
        let file = (target.files as FileList)[0];
        this.savedFile = file;

        this.sertificateName = file.name.replace(/\.[^/.]+$/, "");
      })
  }

  convertDate(date: string){
    let convertedDate = date.split(" ".repeat(8))
      .map((x: string) => x.trim())
      .reverse()
      .join('-')
    return (+new Date(convertedDate) / 1000);
  }

    deleteFile(){
    this.sertificateName = '';
  }
  
  onSubmit(form: FormGroup): void {
      form.value.periodFrom = this.convertDate(form.value.periodFrom);
      form.value.periodTo =  this.convertDate(form.value.periodTo);
      console.log(form.value.periodTo);
      
      this.uploadFilesService.form.append('certificate_description', JSON.stringify(form.value));
      this.uploadFilesService.form.append('certificate_file', this.savedFile as File);
      this.store$.dispatch(new LeadToFourthStep());
      this.formSwichService.setFormTutor(TutorFormList.higherEducation);
  }

}
