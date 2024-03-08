import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NgxIndexedDBService } from 'ngx-indexed-db';
import { AuthService } from 'src/app/auth-module/auth.service';
import { ModalProperties  } from 'src/app/constants/alert-messages';
import { ITeacherRegistartion } from 'src/app/interfaces/teacher-registration.interface';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { TeacherFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { MoreThanZero } from 'src/app/shared/validators/more-than-zero.validator';

@Component({
  selector: 'app-prices-teacher-form',
  templateUrl: './prices-teacher-form.component.html',
  styleUrls: ['./prices-teacher-form.component.scss'],
})
export class PricesTeacherFormComponent {
  constructor(
    private alertService: AlertService,
    private formSwichService: FormSwichService,
    private dbService: NgxIndexedDBService,
    private authService: AuthService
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
    this.formSwichService.setFormTeacher(TeacherFormList.availability);
  }

  onSubmit(form: FormGroup) {
   
    if (form.valid) {
      this.loading = true;
      form.reset();

      // Get Video from indexeddb 
      this.dbService.getByKey('Videos', 1).subscribe((item) => {
        let savedVideo = {
          description: (item as any).description,
          video: this.authService.formatFilesForRequest((item as any).video)
        }; 


      // Check "certificates" if null-value
      let savedCertificates = this.parseStorage('certificates');
      if(savedCertificates !== null) {
        savedCertificates = this.authService.formatFilesForRequest(this.parseStorage('certificates').certificates)
      }
      
      // Object for request
      let teacherRegistration: ITeacherRegistartion = {
        ...this.parseStorage('teacherBeginningDatas'),
        languages: this.authService.formatDatasForRequest(this.parseStorage('languages')),
        photo: this.authService.formatFilesForRequest(this.parseStorage('photo')),
        certificates: savedCertificates, 
        ...this.parseStorage('educations'),
        details: savedVideo,
        ...this.authService.formatScheduleForRequest(this.parseStorage('scheduleList')),
        price: +form.value.price,
      };

      // Deleting null-values
      for (let [key, value] of Object.entries(teacherRegistration)) {
        if (value == null) {
          delete (teacherRegistration as any)[key];
        }
      }

      // Request and after it - clean of storages
      this.authService
        .teacherRegistrate(teacherRegistration)
          .subscribe(
          () => {
            this.alertService.setAlert({
              type: this.alertTypes.success,
              text: ModalProperties.success,
            });
            this.loading = false;
            this.authService.removeFromLocalStorage();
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
