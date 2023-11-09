import { Component, ElementRef, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, fromEvent } from 'rxjs';
import { LeadToThirdStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { UploadFilesService } from 'src/app/services/upload-files.service';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-upload-photo',
  templateUrl: './upload-photo.component.html',
  styleUrls: ['./upload-photo.component.scss'],
})
export class UploadPhotoComponent {
  public uploadProgress!: Observable<any>;

  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
    private uploadFilesService: UploadFilesService
  ) {}

  @ViewChild('file', {static: true}) input!: ElementRef;
  urlPhoto!: string;

  ngOnInit() {
    this.getPreview();
  }

  getPreview(){
    fromEvent(this.fileInput, 'change')
      .subscribe( element => {
        let reader = new FileReader();
          reader.readAsDataURL((element as any).target.files[0]);
          reader.onload = () => {
            this.urlPhoto = <string>reader.result;
          }
      })
  }

  private get fileInput(): HTMLInputElement {
    return this.input.nativeElement;
  }
 
  handlingPick(): void {
    this.input.nativeElement.click();
  }

  uploadBtn(): any {
    // this.uploadFilesService.form.append('file', (this.fileInput as any).files[0]);

    // if((this.fileInput as any).files[0].size > 2e+6){
    //   console.log('Unexpected file size!');
    // } else{
    //   this.uploadFilesService.upload().subscribe(
    //     (data) => {console.log(data)},
    // )}
  }


  deleteFile(){
    this.urlPhoto = '';
  }
  
  leadToUploadCertificate() {
    this.uploadFilesService.form.append('file', (this.fileInput as any).files[0]);

    this.store$.dispatch(new LeadToThirdStep());
    this.formSwichService.setFormTutor(TutorFormList.uploadCertificate);
  }
  
}
