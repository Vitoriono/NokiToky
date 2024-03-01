
import { Component, TemplateRef } from '@angular/core';
import { UserAccountSettings, UserCurrentChangeAvatar } from 'src/app/interfaces/user-settings.interfaces';
import { SettingsModalService } from 'src/app/services/settings-modal.service';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { ImageCroppedEvent } from 'ngx-image-cropper';
import 'hammerjs';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { ModalProperties } from 'src/app/constants/ids-modal-constants';

@Component({
  selector: 'app-profile-image',
  templateUrl: './profile-image.component.html',
  styleUrls: ['./profile-image.component.scss']
})
export class ProfileImageComponent {

  userAccountSettings!: UserAccountSettings;
  userDefaultAvatar: string = 'assets/images/user-avatar.png'
  newAvatarFileName: string = '';
  base64StringWithoutPrefix: string = '';
  isNewAvatarLoaded: boolean = false;
  alertTypes = AlertType;

  imageChangedEvent: any = '';
  croppedImage: any = '';
  isCroppedImage = false;
  isPhotoDeleted = false;
  cropperFrameSize = {
    width: 240,
    height: 240
  };

  constructor ( 
    private settingsModalServie: SettingsModalService,
    private currentUserService: CurrentUserService,
    private alertService: AlertService
  ) { }

  ngOnInit() { 
    this.loadCurrentUserData();
  }

  loadCurrentUserData() {
    this.currentUserService.getCurrentUserSettings().subscribe(
      (userData) => {
        this.userAccountSettings = userData;
        
      },
      (error) => {
        console.error('Failed to load user data from API', error);
      }
    );
  }

  closeSettingsModals() {
    this.settingsModalServie.closeSettingsModal();
  }

  onFileSelected(event: any): void {
    const inputElement = event.target as HTMLInputElement;
    
    if (inputElement.files && inputElement.files.length > 0) {

      const selectedFile = inputElement.files[0];
      const fileName = selectedFile.name;

      const blob = new Blob([selectedFile]);
      const blobUrl = URL.createObjectURL(blob);

      const reader = new FileReader();

      reader.onload = (e: any) => {
        this.imageChangedEvent = { target: { files: [selectedFile] } };
        this.userAccountSettings.avatar = blobUrl;
        this.isCroppedImage = false;

        this.newAvatarFileName = fileName;
        this.isNewAvatarLoaded = true;
      };
      reader.readAsDataURL(selectedFile);
    }
  }

  openEditPhotoModal(editPhotoModal: TemplateRef<any>) {
    this.settingsModalServie.openSettingsModal(editPhotoModal);
    this.clearCroppedImage();
  }

  imageCropped(event: ImageCroppedEvent) {
    if (event.blob) {
      this.convertBlobToBase64(event.blob, (base64String) => {
        this.croppedImage = base64String;
        this.isCroppedImage = true;
      });
    }
  }
  
  convertBlobToBase64(blob: Blob, callback: (base64String: string) => void) {
    const reader = new FileReader();
    reader.onload = () => {
      const base64String = reader.result as string;
      callback(base64String);
    };
    reader.readAsDataURL(blob);
  }
  
  clearCroppedImage() {
    this.croppedImage = '';
    this.isCroppedImage = false;
  }

  saveCroppedImage() {
    this.base64StringWithoutPrefix = this.croppedImage.split(',')[1];
    this.userAccountSettings.avatar = this.croppedImage;

    const changeAvatarData: UserCurrentChangeAvatar = {
    newAvatar: {
      fileName: this.newAvatarFileName, 
      base64Content: this.base64StringWithoutPrefix
    }
  };

  this.currentUserService.changeAvatarCurrentUser(changeAvatarData)
    .subscribe(
      (response) => {
        console.log('Avatar changed successfully:', response);
        this.closeSettingsModals();
        this.isNewAvatarLoaded = false;
        this.alertService.setAlert({
          type: this.alertTypes.success,
          text: ModalProperties.saved,
        });
      },
      (error) => {
        console.error('Error changing avatar:', error);
        this.closeSettingsModals();
      }
    );

  }

  deleteUploadedPhoto() {
    this.userAccountSettings.avatar = 'assets/images/user-avatar.png';
    this.isPhotoDeleted = true;
    this.clearCroppedImage();
  }
}
