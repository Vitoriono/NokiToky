import { Component, OnInit, TemplateRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserTimezone, UserAccountSettings, UserLanguage, UserPhoneCode } from 'src/app/interfaces/user-settings.interfaces';
import { UserSettingsService } from 'src/app/services/user-settings.service';
import { SettingsModalService } from 'src/app/services/settings-modal.service';
import { ImageCroppedEvent } from 'ngx-image-cropper';
import 'hammerjs';


@Component({
  selector: 'app-settings-account',
  templateUrl: './settings-account.component.html',
  styleUrls: ['./settings-account.component.scss']
})
export class SettingsAccountComponent implements OnInit {

  userAccountSettings: UserAccountSettings = {};
  settingAccountForm!: FormGroup;
  userTimezones: UserTimezone[] = [];
  userLanguages: UserLanguage[] = [];
  userPhoneCodes: UserPhoneCode[] = [];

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
  ) { 
    this.userAccountSettings = {
      userFirstName: 'John',
      userLastName: 'Doe',
      userCountryFlag: 'US',
      userPhonePrefix: '+1',
      userPhoneNumber: '0983543478',
      userPhoneCode: { id: 1, phonePrefix: '+38', countryFlag: 'EN' },
      userTimezone:  { id: 1, name: 'Europe/London GMT +0:00'},
      userLanguage: { id: 1, name: 'English'},
      userPhoto: '../../../../assets/images/account-settings-photo.png'
    };
  }

  ngOnInit() {
    this.initForm();
    this.loadUserTimezones();
    this.loadUserLanguages();
    this.loadUserPhoneCodes();
  }

  initForm() {
    this.settingAccountForm = this.formBuilder.group({
      userFirstName: [this.userAccountSettings.userFirstName || '', Validators.required],
      userLastName: [this.userAccountSettings.userLastName || '', Validators.required],
      userPhoneNumber: [this.userAccountSettings.userPhoneNumber || '', Validators.required],
      userPhoneCode: [this.userAccountSettings.userPhoneCode || null, Validators.required],
      userTimezone: [this.userAccountSettings.userTimezone || null, Validators.required],
      userLanguage: [this.userAccountSettings.userLanguage || null, Validators.required],
      userPhoto: [this.userAccountSettings.userPhoto || '', Validators.required],
    });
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
        this.userAccountSettings.userPhoto = blobUrl;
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
    this.userAccountSettings.userPhoto = this.croppedImage;
    this.isCroppedImage = true;
    this.closeSettingsModals();

  }

  deleteUploadedPhoto() {
    this.userAccountSettings.userPhoto = 'assets/images/user-avatar.png';
    this.isPhotoDeleted = true;
    this.clearCroppedImage();

  }
}
