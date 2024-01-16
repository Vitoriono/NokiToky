
import { Component, HostListener, OnInit, TemplateRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserTimezone, UserAccountSettings, UserPhoneCode, UserCurrentUpdateAccount, UserCurrentChangeAvatar, LanguagesAccountSettings } from 'src/app/interfaces/user-settings.interfaces';; 
import { UserSettingsService } from 'src/app/services/user-settings.service';
import { SettingsModalService } from 'src/app/services/settings-modal.service';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { ImageCroppedEvent } from 'ngx-image-cropper';
import 'hammerjs';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { CurrentTeacherService } from 'src/app/services/current-teacher.service';
import { TeacherAccountSettings } from 'src/app/interfaces/teacher-settings.interfaces';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-certificates',
  templateUrl: './certificates.component.html',
  styleUrls: ['./certificates.component.scss']
})
export class CertificatesComponent {
  userAccountSettings!: UserAccountSettings;
  settingAccountForm: FormGroup = new FormGroup({});
  userTimezones: UserTimezone[] = [];
  userLanguages: LanguagesAccountSettings[] = [];
  userPhoneCodes: UserPhoneCode[] = [];
  userDefaultAvatar: string = 'assets/images/user-avatar.png'
  newAvatarFileName: string = '';
  base64StringWithoutPrefix: string = '';
  isNewAvatarLoaded: boolean = false;

  imageChangedEvent: any = '';
  croppedImage: any = '';
  isCroppedImage = false;
  isPhotoDeleted = false;
  cropperFrameSize = {
    width: 240,
    height: 240
  };

  CurrentTeacher!: any;  
  trustedUrl!: any; 

  constructor (
    private formBuilder: FormBuilder, 
    private userSettingsService: UserSettingsService, 
    private settingsModalServie: SettingsModalService,
    private currentUserService: CurrentUserService,
    private currentTeacherService: CurrentTeacherService,
    private sanitaizer: DomSanitizer
  ) { }

  // My Code

  ngOnInit() {
    this.currentTeacherService.getCurrentTeacherSettings().subscribe(value => {
      this.CurrentTeacher = value.certificates;

      this.CurrentTeacher.map( (x: any) => {
        let incomingImgs = x.certificateFile;
        x.certificateFile = this.sanitaizer.bypassSecurityTrustResourceUrl(incomingImgs);
      } )
      console.log(this.CurrentTeacher);
    })

    

    this.initForm();  

    this.loadCurrentUserData();
    this.loadUserTimezones();
    this.loadUserLanguages();
    this.loadUserPhoneCodes();
    
  }
  

  // ngAfterContentInit(){

  //   this.currentTeacherService.getCurrentTeacherSettings().subscribe(value => {
  //     this.CurrentTeacher = value.certificates;
  //     this.CurrentTeacher.map( (x: any) => {
  //       let incomingImgs = `https://docs.google.com/gview?url=${x.certificateFile}&embedded=true`;
  //       x.certificateFile = this.sanitaizer.bypassSecurityTrustResourceUrl(incomingImgs);
  //     } )
  //     console.log(this.CurrentTeacher);
  //   })
  //   console.log("after view init")
  // }

  @HostListener('document:DOMContentLoaded', ['$event'])
  onDomContentLoaded(event: Event) {
    console.log('DOMContentLoaded TODO: your logic');
  }

  //My Code




  initForm() {
    this.settingAccountForm = this.formBuilder.group({
      userFirstName: ['', Validators.required],
      userLastName: ['', Validators.required],
      userPhoneNumber: [null, Validators.pattern(/^\+[0-9]{2,4}[0-9]{9,12}$/)],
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
    this.userSettingsService.getUserLanguages().subscribe(
      (langData) => {
        this.userLanguages = langData;
        
      },
      (error) => {
        console.error('Failed to load user data from API', error);
      }
    );
  }

  loadUserPhoneCodes() {
    this.userPhoneCodes = this.userSettingsService.getUserPhoneCodes();
  }

  // saving all account settings
  onSaveAccountChanges() {
    if (this.settingAccountForm.valid) {
      const formData = this.settingAccountForm.value;

      const avatarChanged = this.isNewAvatarLoaded || this.isCroppedImage;

      const updateData: UserCurrentUpdateAccount = {
        firstName: formData.userFirstName,
        lastName: formData.userLastName,
        phoneNumber: formData.userPhoneNumber,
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
        preferredLanguage: formData.userLanguage,
        logins: [],
        interestIds: [],
        languages: [],
      };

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
              console.log('Account updated successfully:', response);
            }
          }
        );
    } else {
      console.log('There are errors in form validation');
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
