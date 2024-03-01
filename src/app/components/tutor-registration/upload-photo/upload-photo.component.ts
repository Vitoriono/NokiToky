import { Component, ElementRef, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { ImageCroppedEvent } from 'ngx-image-cropper';
import { fromEvent } from 'rxjs';
import { ModalProperties } from 'src/app/constants/ids-modal-constants';
import { LeadToThirdStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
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
    private teacherRegistrationService: TeacherRegistrationService,
    private alertService: AlertService,
    private currentUserService: CurrentUserService
  ) {}

  @ViewChild('file', { static: true }) input!: ElementRef | undefined;


  imageChangedEvent: Event | undefined;
  croppedImage!: Blob | undefined | null;
  edit!: boolean;

  savedEvent!: Event | undefined;
  savedFile!: Blob | undefined | null;

  urlPhoto: string | null | undefined;
  fileName!: string;
  alertTypes = AlertType;

  disabled: boolean = true;
  addCount: number = 0;
  deleteCount: number = 0;
  existPhoto: string | null = ''; 
  showEdit: boolean = true;

  ngOnInit() {
    let photoInStorage = JSON.parse(localStorage.getItem('photo') || 'null' );
    if(photoInStorage !== null) {
      this.urlPhoto = photoInStorage.base64Content;
    } else {
      this.currentUserService.getCurrentUserSettings().subscribe((data) => {
        this.urlPhoto = data.avatar
        if(data.avatar)
          this.showEdit = false;
      })
    }
    this.setPreview();
  }

  private get fileInput(): HTMLInputElement {
    return this.input!.nativeElement;
  }

  handlingPick(): void {
    this.input!.nativeElement.click();
  }

  setPreview() {
    fromEvent(this.fileInput, 'change').subscribe((event) => {
      this.showEdit = true;

      let target = event?.target as HTMLInputElement;
      let file = (target.files as FileList)[0];
      let fileSize = +(file.size * Math.pow(10, -6)).toFixed(1);

      if (fileSize > 2) {
        this.alertService.setAlert({
          type: this.alertTypes.warning,
          text: ModalProperties.warningUploadFile,
        });
      } else {
        this.fileName = file.name;
        this.savedEvent = event;
        this.teacherRegistrationService
          .fromBlobToBase64(file)
          .subscribe((converted) => {
            this.urlPhoto = converted;
            ++this.addCount;
            this.disabled = this.teacherRegistrationService
              .validExistItem(this.addCount, this.deleteCount);
          });
      }
    });
  }

  editPhoto() {
    this.imageChangedEvent = this.savedEvent;
  }

  imageCropped(event: ImageCroppedEvent) {
    this.croppedImage = event.blob;
  }

  saveEditedPhoto() {
    this.imageChangedEvent = undefined;
    this.teacherRegistrationService
      .fromBlobToBase64(this.croppedImage as Blob)
      .subscribe((converted) => {
        this.urlPhoto = converted;
      });
  }

  cancelEditing() {
    this.imageChangedEvent = undefined;
  }

  deleteFile() {
    ++this.deleteCount;
    this.disabled = this.teacherRegistrationService
      .validExistItem(this.addCount, this.deleteCount);
    this.savedEvent = undefined;
    this.urlPhoto = undefined;
  }

  backToPrevious() {
    this.formSwichService.setFormTutor(TutorFormList.beginningForm);
  }

  leadToUploadCertificate() {
    if(!this.showEdit){
      localStorage.setItem('photo', 'null');
    } else {
      localStorage.setItem(
        'photo',
        JSON.stringify({
          fileName: this.fileName,
          base64Content: this.urlPhoto
        })
      );
    }
    this.store$.dispatch(new LeadToThirdStep());
    this.formSwichService.setFormTutor(TutorFormList.uploadCertificate);
  }
}
