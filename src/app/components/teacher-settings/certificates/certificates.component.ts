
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
import { dateValidator } from 'src/app/shared/validators/date-validator';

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

  ngOnInit() {
   

   
    this.currentTeacherService.getCurrentTeacherSettings().subscribe(value => {
      this.CurrentTeacher = value.certificates;

      this.CurrentTeacher.map( (x: any) => {
        let incomingImgs = `https://docs.google.com/gview?url=${x.certificateFile}&embedded=true`;
        x.certificateFile = this.sanitaizer.bypassSecurityTrustResourceUrl(incomingImgs);
        this.loading = true;
      })
      console.log(value);
    })

    this.currentTeacherService.getCurrentTeacherSettings().subscribe(value => {
      this.educationList = value.educations;
    })
  

    this.initForm(); 
  }
  

 

  form: FormGroup = new FormGroup({});
  dateMask = `00${DIVIDER}00${DIVIDER}0000`;
  educationList: Array<TeacherAccountEducation> = [];
  selectedUniversity: string = '';
  showUniversityList: boolean = false;
  selectedEducation!: TeacherAccountEducation | undefined;
  create: boolean = false;


  closeSettingsModals() {
    this.settingsModalService.closeSettingsModal();
    this.form.reset({start: '', finish: ''});
  }

  initForm() {
    this.form = this.formBuilder.group({
      university: new FormControl('', [Validators.required, Validators.minLength(2)]),
      degree: new FormControl('', [Validators.required, Validators.minLength(2)]),
      specialty: new FormControl('', [Validators.required, Validators.minLength(2)]),
      start: new FormControl('', [Validators.required, dateValidator.dateValid ]),
      finish: new FormControl('', [Validators.required, dateValidator.dateValid ]),
    });
  }

  getEducation(i: number, university: string, modalEducationTemplate: TemplateRef<any>) {
    this.settingsModalService.openEducationModal(modalEducationTemplate);
    this.selectedUniversity = university;
    this.showUniversityList = false;
    this.selectedEducation = this.educationList[i];
    this.setFormData();
  }

  setFormData() {
    if (this.selectedEducation) {
      this.form.setValue({
        university: this.selectedEducation.university || '',
        degree: this.selectedEducation.degree || '',
        specialty: this.selectedEducation.specialty || '',
        start: this.teacherRegistrationService.formateDateForShow(this.selectedEducation.start) || '',
        finish: this.teacherRegistrationService.formateDateForShow(this.selectedEducation.finish) || '',
      });
    }
  }
  
  createEducation(modalEducationTemplate: TemplateRef<any>) {
    this.settingsModalService.openEducationModal(modalEducationTemplate);
    this.selectedEducation = undefined;
    this.form.reset({start: '', finish: ''});
  }

  updateEducation() {
    this.form.value.start = this.teacherRegistrationService.formateDate(this.form.value.start);
    this.form.value.finish = this.teacherRegistrationService.formateDate(this.form.value.finish);

    let updateForm = {
      id: this.selectedEducation?.id,
      ...this.form.value
    }

    this.currentTeacherService.updateEducationItem(updateForm)
      .subscribe(() => {
        this.closeSettingsModals();
      })
  }

//Submit for Create/Update

  onSubmit(form: FormGroup){
    if (this.selectedEducation) {
      this.currentTeacherService.deleteEducationItem(+this.selectedEducation.id)
        .subscribe(() => {
          this.closeSettingsModals();
        });       
    } else {
      form.value.start = this.teacherRegistrationService.formateDate(form.value.start);
      form.value.finish = this.teacherRegistrationService.formateDate(form.value.finish);

      this.currentTeacherService.createEducationItem(form.value)
        .subscribe(() => {
          this.closeSettingsModals();
      }); 
    }
  }

  //My Code




 
}
