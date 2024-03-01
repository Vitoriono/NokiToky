import { Component, OnInit, TemplateRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserAccountSettings, UserCurrentUpdateAccount, UserCurrentChangeAvatar, LanguageData, TimezoneData } from 'src/app/interfaces/user-settings.interfaces';; 
import { UserSettingsService } from 'src/app/services/user-settings.service';
import { SettingsModalService } from 'src/app/services/settings-modal.service';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { phoneValidator } from 'src/app/shared/validators/phone.validator';
import { inputEmptyValidator } from 'src/app/shared/validators/input-empty.validators';
import { ImageCroppedEvent } from 'ngx-image-cropper';
import 'hammerjs';
import * as intlTelInput from 'intl-tel-input';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { ModalProperties } from 'src/app/constants/ids-modal-constants';


@Component({
  selector: 'app-settings-account',
  templateUrl: './settings-account.component.html',
  styleUrls: ['./settings-account.component.scss']
})
export class SettingsAccountComponent implements OnInit {
  userAccountSettings!: UserAccountSettings;
  settingAccountForm: FormGroup = new FormGroup({});
  userTimezones: TimezoneData[] = [];
  userLanguages: LanguageData[] = [];
  preferredLanguageList: string[] = ['en', 'uk'];
  userDefaultAvatar: string = 'assets/images/user-avatar.png'
  newAvatarFileName: string = '';
  countryCode: string | undefined | null;
  userPhone: string = '';
  base64StringWithoutPrefix: string = '';
  isNewAvatarLoaded: boolean = false;
  isError: { [key: string]: boolean } = {};
  imageChangedEvent: any = '';
  croppedImage: any = '';
  isCroppedImage = false;
  isPhotoDeleted = false;
  cropperFrameSize = {
    width: 240,
    height: 240
  };
  phoneCodeList!: Array<Object>;
  separatePhone: {code: string, country: string, clearPhone: string} = {code: '', country: '', clearPhone: ''};
  invokeCode: any;
  alertTypes = AlertType;

  constructor (
    private formBuilder: FormBuilder, 
    private userSettingsService: UserSettingsService, 
    private settingsModalServie: SettingsModalService,
    private currentUserService: CurrentUserService,
    private alertService: AlertService,
  ) { }

  ngOnInit() {
    this.initForm();  
    this.loadCurrentUserData();
    this.loadUserTimezones();
    this.loadUserLanguages();
  }

  onInputChange(value: string) {
    this.countryCode = document.querySelector('.iti__selected-dial-code')?.textContent
    this.userPhone = this.countryCode + value.replace(/[ -]/g, '');
  }

  getPhoneCodeList(): Array<Object> {
    this.invokeCode = document.querySelector('#invoke-codes');
    return (intlTelInput(this.invokeCode!) as any).countries
  }

  getSeparatedPhone(currentUser: UserAccountSettings) {
    this.getPhoneCodeList().map(item => {
      if( `+${(item as any).dialCode}` == currentUser.phoneNumber.slice(0, 4)) {
        this.separatePhone = {
          code: `+${(item as any).dialCode}`, 
          country: (item as any).iso2, 
          clearPhone: currentUser.phoneNumber.slice(4, currentUser.phoneNumber.length)
        };
      } else if( `+${(item as any).dialCode}` == currentUser.phoneNumber.slice(0, 3)){
        this.separatePhone = {
          code: `+${(item as any).dialCode}`, 
          country: (item as any).iso2, 
          clearPhone: currentUser.phoneNumber.slice(3, currentUser.phoneNumber.length)
        };
      } else if( `+${(item as any).dialCode}` == currentUser.phoneNumber.slice(0, 2)) {
        this.separatePhone = {
          code: `+${(item as any).dialCode}`, 
          country: (item as any).iso2, 
          clearPhone: currentUser.phoneNumber.slice(2, currentUser.phoneNumber.length)
        };
      }
    })
  }

  initIntlTelInput(currentUser: UserAccountSettings) {
    const phoneInput = document.querySelector('#phoneNumber');
    
    if(phoneInput && currentUser.phoneNumber == null){
      this.countryCode = '+380'
      intlTelInput(phoneInput, {
        initialCountry: 'ua',
        // @ts-ignore
        showSelectedDialCode: true,
        utilsScript: '/node_modules/intl-tel-input/build/js/utils.js'
      })
    } else if(phoneInput && currentUser.phoneNumber != null){

      this.getSeparatedPhone(currentUser);
      document.querySelector('.iti')?.remove();

      this.countryCode = this.separatePhone.code;
      intlTelInput(phoneInput, {
        initialCountry: this.separatePhone.country,
        // @ts-ignore
        showSelectedDialCode: true,
        utilsScript: '/node_modules/intl-tel-input/build/js/utils.js'
      })
    }
  }

  initForm() {
    this.settingAccountForm = this.formBuilder.group({
      userFirstName: ['', [Validators.required, inputEmptyValidator()]],
      userLastName: ['', [Validators.required, inputEmptyValidator()]],
      userPhoneNumber: ['', [Validators.required, phoneValidator()]],
      userPhoneCode: [null],
      userTimezone: [''],
      localizationMessage: [''],
      userLanguage: [''],
      userPhoto: [''],
    });
  }

  loadCurrentUserData() {
    this.currentUserService.getCurrentUserSettings().subscribe(
      (userData) => {
        this.userAccountSettings = userData;
        this.initIntlTelInput(userData);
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
        userPhoneNumber: this.separatePhone.clearPhone,
        userPhoneCode: null,
        userTimezone: this.userAccountSettings.timeZoneId || '',
        localizationMessage: this.userAccountSettings.preferredLanguage || 'en',
        userLanguage: this.userAccountSettings.languages.length > 0 ? this.userAccountSettings.languages[0].languageId : null,
        userPhoto: this.userAccountSettings.avatar || '',
      });
    }
  }

  isSubmitSettingAccount(): boolean {
    return this.settingAccountForm.valid;
  }

  onFocus(controlName: string) {
    this.isError[controlName] = false; 
  }

  onBlur(controlName: string) {
    const control = this.settingAccountForm.get(controlName);
  
    if (control) {
      const controlErrors = control.errors as { [key: string]: boolean };
  
      if (!control.value) {
        this.isError[controlName] = control.touched && !!controlErrors;
      } else if (controlErrors) {
        this.isError[controlName] = control.touched; 
      }
    }
  }

  // validations for phone number
  getErrorMessages(fieldName: string): string[] {
    const control = this.settingAccountForm.get(fieldName);
    const errors: string[] = [];

    if (control) {
      const controlErrors = control.errors as { [key: string]: boolean };

      if (controlErrors) {
        Object.keys(controlErrors).forEach((key: string) => {
          const errorKey = key as keyof typeof controlErrors;

          const errorValue = controlErrors[errorKey];
          if (typeof errorValue === 'string') {
            errors.push(errorValue);
          }
        });
      }
    }

    return errors;
  }

  loadUserTimezones() {
    this.userSettingsService.getUserTimezones().subscribe(
      (timezonesData) => {
        this.userTimezones = timezonesData;
      },
      (error) => {
        console.error('Failed to load user languages:', error);
      }
    );
  }

  loadUserLanguages() {
    this.userSettingsService.getUserLanguages().subscribe(
      (langData) => {
        this.userLanguages = langData;
      },
      (error) => {
        console.error('Failed to load user languages:', error);
      }
    );
  }

  // saving all account settings
  onSaveAccountChanges() {
    if(this.isNewAvatarLoaded){
      this.alertService.setAlert({
        type: this.alertTypes.danger,
        text: 'You should edit the new photo!',
      });
    } else {
      if (this.settingAccountForm.valid) {
        const formData = this.settingAccountForm.value;

        const avatarChanged = this.isNewAvatarLoaded || this.isCroppedImage;

        const currentLanguage = this.userAccountSettings.languages.length > 0
        ? this.userAccountSettings.languages[0]
        : { languageId: '', level: '', purpose: '' };

        const currentLogins = this.userAccountSettings.logins;
        const currentInterestIds = this.userAccountSettings.interestIds;

        const updateData: UserCurrentUpdateAccount = {
          firstName: formData.userFirstName,
          lastName: formData.userLastName,
          phoneNumber: this.userPhone,
          deleteAvatar: this.isPhotoDeleted,

          ...(avatarChanged
            ? {
                newAvatar: {
                  fileName: this.newAvatarFileName,
                  base64Content: this.base64StringWithoutPrefix,
                },
              }
            : {}),
          timeZoneId: formData.userTimezone,
          preferredLanguage: formData.localizationMessage,
          logins: currentLogins,
          interestIds: currentInterestIds,
          languages: [{
            languageId: formData.userLanguage,
            level: currentLanguage.level,
            purpose: currentLanguage.purpose,
          }],
        };

        console.log('UPDATE', updateData);

        this.currentUserService
          .updateCurrentUserAccount(updateData)
          .pipe(
            catchError((error) => {
              console.error('Error updating account:', error);
              return of(null);
            })
          )
          .subscribe(
            (response: any) => {
              if (response) {
                this.alertService.setAlert({
                  type: this.alertTypes.success,
                  text: ModalProperties.updated,
                });
                console.log('Account updated successfully:', response);
              }
            }
          );
      } else {
        console.log('There are errors in form validation');
      }
    }  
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

  // uploading and editing user photo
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
    console.log('Cropped Image Base64:', this.croppedImage);

    this.base64StringWithoutPrefix = this.croppedImage.split(',')[1];
    this.userAccountSettings.avatar = this.croppedImage;

  // changing avatar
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
