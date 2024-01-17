import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { fromEvent } from 'rxjs';
import { SUCCESS_UPLOAD_FILE } from 'src/app/constants/ids-modal-constants';
import { LeadToSixStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { CurrentTeacherService } from 'src/app/services/current-teacher.service';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-about-me',
  templateUrl: './about-me.component.html',
  styleUrls: ['./about-me.component.scss']
})
export class AboutMeComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
    private teacherRegistrationService: TeacherRegistrationService,
    private currentTeacherService: CurrentTeacherService,
    private alertService: AlertService
  ) {}

  @ViewChild('file', { static: true }) inputUpload!: ElementRef;
  savedFile!: string;
  fileName!: string;
  form!: FormGroup;
  alertTypes = AlertType;
  disabled: boolean = true;
  addCount: number = 0;

  //  My code
  
  countryList: Array<{id: number, name: string}> = [];
  selectedCountry: string = '';
  showCountryList: boolean = false;
  descrText: string = '';
  takenText: string = '';
  countryId!: number;
  // descrVideo: string = ''



  // My code 


  ngOnInit(): void {
    this.currentTeacherService.getCurrentTeacherSettings()
      .subscribe(value => {
        this.savedFile = value.video;
        this.descrText = value.description;
        this.countryId = value.countryId;
        this.setFormData();
        
        this.currentTeacherService.getCoutriesAll()
          .subscribe(elem => {
          this.countryList = elem;
          this.selectedCountry = elem.filter((elem) => elem.id == value.countryId)[0].name 
        })
      })

    this.setDescription();
    this.getForm();
  }

  getTextArea() {
    this.takenText = this.descrText;
    this.setFormData(); 
  }

  setFormData() {
    this.form.setValue({
      description: this.descrText || '',
    });
  }

  getCountry(countryId: number, countryName: string) {
    this.selectedCountry = countryName;
    this.showCountryList = false;
    this.countryId = countryId;
  }

  getForm(): void {
    this.form = new FormGroup({
      description: new FormControl('', [ Validators.required, Validators.minLength(20) ]),
    });
  }



  private get fileInput(): HTMLInputElement {
    return this.inputUpload.nativeElement;
  }

  handlingPick() {
    this.inputUpload.nativeElement.click();
  }

  setDescription() {
    fromEvent(this.fileInput, 'change').subscribe((event) => {
      let target = event?.target as HTMLInputElement;
      let file = (target.files as FileList)[0];

      this.teacherRegistrationService
        .fromBlobToBase64(file)
        .subscribe((converted) => {
          this.savedFile = converted;
        });

      this.fileName = file.name;
      
      if (this.fileName) {
        this.alertService.setAlert({
          type: this.alertTypes.success,
          text: SUCCESS_UPLOAD_FILE,
        });
        this.disabled = false;
      }
    });
  }

  onSubmit(form: FormGroup) {
    this.currentTeacherService.updateDescriptionItem({...form.value, countryId: this.countryId })
      .subscribe(() => {
        console.log('Description updated');
    })
  }

  //Update Video

  submitVideo() {
    let newVideo = {
      newVideo: {
        fileName: this.fileName,
        base64Content: this.savedFile.split(',').slice(1).join(','),
      }
    }
            
    this.currentTeacherService.updateVideoItem(newVideo)
      .subscribe(() => {
        console.log('Video updated')
    })
  }
}
