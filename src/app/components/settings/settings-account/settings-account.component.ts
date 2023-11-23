import { Component, OnInit, TemplateRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserTimezone, UserAccountSettings, UserLanguage, UserPhoneCode } from 'src/app/interfaces/user-settings.interfaces';
import { UserSettingsService } from 'src/app/services/user-settings.service';
import { SettingsModalService } from 'src/app/services/settings-modal.service';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { ImageCroppedEvent } from 'ngx-image-cropper';
import 'hammerjs';


@Component({
  selector: 'app-settings-account',
  templateUrl: './settings-account.component.html',
  styleUrls: ['./settings-account.component.scss']
})
export class SettingsAccountComponent implements OnInit {

  userAccountSettings!: UserAccountSettings;
  settingAccountForm: FormGroup = new FormGroup({});
  userTimezones: UserTimezone[] = [];
  userLanguages: UserLanguage[] = [];
  userPhoneCodes: UserPhoneCode[] = [];
  userDefaultAvatar: string = 'assets/images/user-avatar.png'

  imageChangedEvent: any = '';
  croppedImage: any = '';
  isCroppedImage = false;
  isPhotoDeleted = false;
  cropperFrameSize = {
    width: 240,
    height: 240
  };

  constructor (
    private formBuilder: FormBuilder, 
    private userSettingsService: UserSettingsService, 
    private settingsModalServie: SettingsModalService,
    private currentUserService: CurrentUserService
  ) { }

  ngOnInit() {
    this.initForm();  

    this.loadCurrentUserData();
    this.loadUserTimezones();
    this.loadUserLanguages();
    this.loadUserPhoneCodes();
  }

  initForm() {
    this.settingAccountForm = this.formBuilder.group({
      userFirstName: ['', Validators.required],
      userLastName: ['', Validators.required],
      userPhoneNumber: [null],
      userPhoneCode: [null],
      userTimezone: ['', Validators.required],
      userLanguage: ['', Validators.required],
      userPhoto: ['', Validators.required],
    });
  }

  loadCurrentUserData() {
    this.currentUserService.getCurrentUserSettings().subscribe(
      (userData) => {
        this.userAccountSettings = userData;
        this.setFormData();
      },
      (error) => {
        console.error('Failed to load user data from API', error);
      }
    );
  }

  setFormData() {
    if (this.userAccountSettings) {
      this.settingAccountForm.setValue({
        userFirstName: this.userAccountSettings.firstName || '',
        userLastName: this.userAccountSettings.lastName || '',
        userPhoneNumber: null,
        userPhoneCode: null,
        userTimezone: this.userAccountSettings.timeZoneId || '',
        userLanguage: this.userAccountSettings.preferredLanguage || '',
        userPhoto: this.userAccountSettings.avatar || '',
      });
    }
  }

  loadUserTimezones() {
    this.userTimezones = this.userSettingsService.getUserTimezones();
  }

  loadUserLanguages() {
    this.userLanguages = this.userSettingsService.getUserLanguages();
  }

  loadUserPhoneCodes() {
    this.userPhoneCodes = this.userSettingsService.getUserPhoneCodes();
  }

  openDeleteAccountModal(deleteAccountModal: TemplateRef<any>) {
    this.settingsModalServie.openSettingsModal(deleteAccountModal);
  }

  closeSettingsModals() {
    this.settingsModalServie.closeSettingsModal();
  }

  onDeleteAccount() {
    console.log('Account was deleted');
  }

  // uploading anf editing user photo
  onFileSelected(event: any): void {
    const inputElement = event.target as HTMLInputElement;
    
    if (inputElement.files && inputElement.files.length > 0) {

      const selectedFile = inputElement.files[0];
      const blob = new Blob([selectedFile]);
      const blobUrl = URL.createObjectURL(blob);
      const reader = new FileReader();

      reader.onload = (e: any) => {
        this.imageChangedEvent = { target: { files: [selectedFile] } };
        this.userAccountSettings.avatar = blobUrl;
        this.isCroppedImage = false;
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
    console.log('Cropped Image Base64:', this.croppedImage);
    this.userAccountSettings.avatar = this.croppedImage;
    this.isCroppedImage = true;
    this.closeSettingsModals();
  }

  deleteUploadedPhoto() {
    this.userAccountSettings.avatar = 'assets/images/user-avatar.png';
    this.isPhotoDeleted = true;
    this.clearCroppedImage();
  }
}
