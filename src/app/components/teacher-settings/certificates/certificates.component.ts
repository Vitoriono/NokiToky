
import { Component, HostListener, OnInit, TemplateRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { UserTimezone, UserAccountSettings, UserPhoneCode, UserCurrentUpdateAccount, UserCurrentChangeAvatar, LanguagesAccountSettings } from 'src/app/interfaces/user-settings.interfaces';; 
import { UserSettingsService } from 'src/app/services/user-settings.service';
import { SettingsModalService } from 'src/app/services/settings-modal.service';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { ImageCroppedEvent } from 'ngx-image-cropper';
import 'hammerjs';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { CurrentTeacherService } from 'src/app/services/current-teacher.service';
import { TeacherAccountCertificates, TeacherAccountEducation, TeacherAccountSettings } from 'src/app/interfaces/teacher-settings.interfaces';
import { DomSanitizer } from '@angular/platform-browser';
import { DIVIDER } from 'src/app/constants/tutor-registration.constants';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { dateValidator, groupValidator } from 'src/app/shared/validators/date-validator';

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

  CurrentTeacher!: Array<TeacherAccountCertificates>;  
  trustedUrl!: any;

  constructor (
    private formBuilder: FormBuilder, 
    private userSettingsService: UserSettingsService, 
    private settingsModalServie: SettingsModalService,
    private currentUserService: CurrentUserService,
    private currentTeacherService: CurrentTeacherService,
    private sanitaizer: DomSanitizer,
    
    private settingsModalService: SettingsModalService,
    private teacherRegistrationService: TeacherRegistrationService
  ) { }

  // My Code
    loading: boolean = false;

    getCurrentTeacher() {
      this.currentTeacherService.getCurrentTeacherSettings().subscribe(value => {
        this.CurrentTeacher = value.certificates;
  
        
      })
    }

  ngOnInit() {
    this.getCurrentTeacher();
    this.initForm(); 
  }
  

 

  form: FormGroup = new FormGroup({});
  dateMask = `00${DIVIDER}00${DIVIDER}0000`;
  educationList: Array<TeacherAccountEducation> = [];
  selectedCertificate: any;
  showUniversityList: boolean = false;
  selectedEducation!: TeacherAccountEducation | undefined;
  create: boolean = false;


  deleteCertificate(item: any){
    this.currentTeacherService.deleteCertificatesItem(item.id)
        .subscribe(() => {
          this.currentTeacherService.getCurrentTeacherSettings().subscribe(value => {
            this.CurrentTeacher = value.certificates;
          })
        }); 
  }

  fullScreen(item: any) {
    window.open(item.certificateFile, "_blank");
  }

  closeSettingsModals() {
    this.settingsModalService.closeSettingsModal();
    this.form.reset({start: '', finish: ''});
  }

  initForm() {
    this.form = this.formBuilder.group({
      name: new FormControl('', [Validators.required, Validators.minLength(2)]),
      description: new FormControl('', [Validators.required, Validators.minLength(2)]),
      authority: new FormControl('', [Validators.required, Validators.minLength(2)]),
      start: new FormControl('', [Validators.required, dateValidator.dateValid ]),
      finish: new FormControl('', [Validators.required, dateValidator.dateValid ]),
      certificateFile: new FormGroup({
        fileName: new FormControl (null,Validators.required),
        base64Content: new FormControl (null,Validators.required),
      })
    }, {validators: groupValidator});
  }

  getCertificate(certificate: any, modalCertificateTemplate: TemplateRef<any>) {

    console.log(certificate);
    
      this.settingsModalService.openEducationModal(modalCertificateTemplate);
      this.selectedCertificate = certificate;
      this.setFormData();
    
  }

  setFormData() {
    if (this.selectedCertificate) {
      this.form.setValue({
        name: this.selectedCertificate.name || '',
        description: this.selectedCertificate.description || '',
        authority: this.selectedCertificate.authority || '',
        start: this.teacherRegistrationService.formateDateForShow(this.selectedCertificate.start) || '',
        finish: this.teacherRegistrationService.formateDateForShow(this.selectedCertificate.finish) || '',
        certificateFile: {
          fileName:  '',
          base64Content: ''
        }
      });
    }
  }

  handlingPick(): void {
    const element: HTMLElement | null = document.getElementById(`file_pick`);
      element?.click()
  }


  onFilePicked(event: Event){
    let target = event?.target as HTMLInputElement;
    let file = (target.files! as FileList)[0];

    this.teacherRegistrationService.fromBlobToBase64(file)
        .subscribe(converted => {
          this.form.controls['certificateFile'].setValue({
            fileName:  file.name,
            base64Content: converted.split(",").slice(1).join(","),
          })
        });
  }

  createCertificate(modalEducationTemplate: TemplateRef<any>) {
    this.settingsModalService.openEducationModal(modalEducationTemplate);
    this.selectedCertificate = undefined;
    this.form.reset({start: '', finish: ''});
  }

  updateCertificate() {
    this.form.value.start = this.teacherRegistrationService.formateDate(this.form.value.start);
    this.form.value.finish = this.teacherRegistrationService.formateDate(this.form.value.finish);
  
  if(!this.form.value.certificateFile.fileName) {
      let updatedCertificate = {...this.form.value}
        delete updatedCertificate.certificateFile;

      this.currentTeacherService.updateCertificatesItem ({id: this.selectedCertificate.id, ...updatedCertificate})
        .subscribe(() => {
          this.closeSettingsModals();
        })    
    } else {
      this.currentTeacherService.updateCertificatesItem ({id: this.selectedCertificate.id, ...this.form.value})
        .subscribe(() => {
          this.closeSettingsModals();
        }) 
    }
  }

//Submit for Create/Update

  onSubmit(form: FormGroup){
    if (this.selectedCertificate) {
      this.currentTeacherService.deleteCertificatesItem(+this.selectedCertificate.id)
        .subscribe(() => {
          this.getCurrentTeacher();
          this.closeSettingsModals();
        });       
    } else {
      form.value.start = this.teacherRegistrationService.formateDate(form.value.start);
      form.value.finish = this.teacherRegistrationService.formateDate(form.value.finish);

      this.currentTeacherService.createCertificatesItem(form.value)
        .subscribe(() => {
          this.getCurrentTeacher();
          this.closeSettingsModals();
      }); 
    }
  }

  //My Code




 
}
