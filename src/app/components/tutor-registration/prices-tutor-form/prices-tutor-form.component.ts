import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NgxIndexedDBService } from 'ngx-indexed-db';
import { SUCCESS_REGIST_ALERT } from 'src/app/constants/ids-modal-constants';
import {
  SHIFT_PRICE_INPUT,
  SHIFT_PRICE_REMOVE,
} from 'src/app/constants/tutor-registration.constants';
import { ITeacherRegistartion } from 'src/app/interfaces/teacher-registration.interface';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { MoreThanZero } from 'src/app/shared/validators/more-than-zero.validator';

@Component({
  selector: 'app-prices-tutor-form',
  templateUrl: './prices-tutor-form.component.html',
  styleUrls: ['./prices-tutor-form.component.scss'],
})
export class PricesTutorFormComponent {
  constructor(
    private teacherRegistrationService: TeacherRegistrationService,
    private alertService: AlertService,
    private formSwichService: FormSwichService,
    private dbService: NgxIndexedDBService
  ) {}

  @Output() newItemEvent = new EventEmitter();

  form!: FormGroup;
  disabled: boolean = false;
  alertTypes = AlertType;
  loading: boolean = false;

  ngOnInit(): void {
    this.getForm();
  }

  getForm(): void {
    this.form = new FormGroup({
      price: new FormControl(0, [Validators.required, MoreThanZero.priceValid]),
    });
  }

  parseStorage(key: string) {
    return JSON.parse(localStorage.getItem(key) || 'null');
  }

  backToPrevious() {
    this.formSwichService.setFormTutor(TutorFormList.availability);
  }

  // removeItems: Array<string> = [
  //   'checkLevel', 
  //   'savedDatas', 
  //   'tutorBeginningDatas',
  //   'languages',
  //   'photo',
  //   'certificates',
  //   'educations',
  //   'scheduleList',
  //   'scheduleCounter'
  // ]

  // removeFromLocalStorage() {
  //   for(let i=0; i < this.removeItems.length; i++){
  //     localStorage.removeItem(this.removeItems[i]);
  //   }
  // }


  onSubmit(form: FormGroup) {
   
    if (form.valid) {
      this.loading = true;
      form.reset();

      // Get Video from indexeddb 
      this.dbService.getByKey('Videos', 1).subscribe((item) => {
        let savedVideo = {
          description: (item as any).description,
          video: this.teacherRegistrationService.formatFilesForRequest((item as any).video)
        }; 


      // Check "certificates" if null-value
      let savedCertificates = this.parseStorage('certificates');
      if(savedCertificates !== null) {
        savedCertificates = this.teacherRegistrationService.formatFilesForRequest(this.parseStorage('certificates').certificates)
      }
      
      // Object for request
      let tutorRegistration: ITeacherRegistartion = {
        ...this.parseStorage('tutorBeginningDatas'),
        languages: this.teacherRegistrationService.formatDatasForRequest(this.parseStorage('languages')),
        photo: this.teacherRegistrationService.formatFilesForRequest(this.parseStorage('photo')),
        certificates: savedCertificates, 
        ...this.parseStorage('educations'),
        details: savedVideo,
        ...this.teacherRegistrationService.formatScheduleForRequest(this.parseStorage('scheduleList')),
        price: +form.value.price,
      };

      // Deleting null-values
      for (let [key, value] of Object.entries(tutorRegistration)) {
        if (value == null) {
          delete (tutorRegistration as any)[key];
        }
      }

      

      // Request and after it - clean of storages
      this.teacherRegistrationService
        .teacherRegistrate(tutorRegistration)
          .subscribe(
          () => {
            this.alertService.setAlert({
              type: this.alertTypes.success,
              text: SUCCESS_REGIST_ALERT,
            });
            this.loading = false;
            this.teacherRegistrationService.removeFromLocalStorage();
            this.newItemEvent.emit();
            this.dbService.deleteDatabase().subscribe((deleted) => {
              console.log('Database deleted successfuly: ', deleted)
            })
          },
          (error) => {
            this.loading = false;
            this.alertService.setAlert({
              type: this.alertTypes.danger,
              text: error.message,
            });
          },
          () => {}
        );
      });
        
    } else {
      this.disabled = true;
    }
  }
}
