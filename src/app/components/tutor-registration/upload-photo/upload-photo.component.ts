import { Component, ElementRef, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { ImageCroppedEvent } from 'ngx-image-cropper';
import { fromEvent } from 'rxjs';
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
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
    private uploadFilesService: UploadFilesService
    ) {}
    
    imageChangedEvent: Event | undefined;
    croppedImage!: Blob | undefined | null;
    edit!: boolean;
    savedEvent!: Event | undefined;
    savedFile!: Blob | undefined | null;
    urlPhoto!: string | undefined;
    @ViewChild('file', {static: true}) input!: ElementRef | undefined;
    
  ngOnInit() {
    this.setPreview();
  }

  private get fileInput(): HTMLInputElement {
    return this.input!.nativeElement;
  }

  handlingPick(): void {
    this.input!.nativeElement.click();
  }

  fromBlobToBase64(blob: Blob){
     let reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onload = () => {
          this.urlPhoto = <string>reader.result;
      }
  }

  setPreview(){
     fromEvent(this.fileInput, 'change')
      .subscribe( event => {
        let target = event?.target as HTMLInputElement;
        let file = (target.files as FileList)[0];
        
        this.savedEvent = event;
        this.savedFile = file;
        this.fromBlobToBase64(file);
      })
  }

  editPhoto(){
    this.imageChangedEvent = this.savedEvent;
  }
  
  imageCropped(event: ImageCroppedEvent) {
    this.croppedImage  = event.blob;
  }

  saveEditedPhoto(){
    this.savedFile = this.croppedImage;
    this.fromBlobToBase64(this.croppedImage as Blob);
    this.imageChangedEvent = undefined;
  }

  cancelEditing(){
    this.imageChangedEvent = undefined;
  }

  deleteFile(){
    this.savedEvent = undefined;
    this.urlPhoto = undefined;
  }

  leadToUploadCertificate() {
    this.uploadFilesService.form.append('photo_file', this.savedFile as Blob | File);
    this.store$.dispatch(new LeadToThirdStep());
    this.formSwichService.setFormTutor(TutorFormList.uploadCertificate);
  }
  
}
