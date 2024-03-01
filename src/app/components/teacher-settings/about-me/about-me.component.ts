import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { fromEvent } from 'rxjs';
import { ModalProperties } from 'src/app/constants/ids-modal-constants';
import { CurrentTeacherService } from 'src/app/services/current-teacher.service';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';

@Component({
  selector: 'app-about-me',
  templateUrl: './about-me.component.html',
  styleUrls: ['./about-me.component.scss']
})
export class AboutMeComponent {
  constructor(
    private teacherRegistrationService: TeacherRegistrationService,
    private currentTeacherService: CurrentTeacherService,
    private alertService: AlertService
  ) {}

  @ViewChild('file', { static: true }) inputUpload!: ElementRef;
  form!: FormGroup;
  countryList: Array<{id: number, name: string}> = [];
  savedFile!: string;
  fileName!: string;
  alertTypes = AlertType;

  videoDisabled: boolean = false;
  descripDisabled: boolean = false;

  selectedCountry: string = '';
  showCountryList: boolean = false;
  descrText: string = '';
  takenText: string = '';
  countryId!: number;
  selectedVideo: any | null = null;
  
  getForm(): void {
    this.form = new FormGroup({
      description: new FormControl('', [ Validators.required, Validators.minLength(20) ]),
    });
  }

  setFormData() {
    this.form.setValue({
      description: this.descrText || '',
    });
  }

  getTextArea() {
    this.takenText = this.descrText;
    this.setFormData(); 
  }

  ngOnInit(): void {
    this.teacherRegistrationService.showOrHideList();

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

  getCountry(countryId: number, countryName: string) {
    this.selectedCountry = countryName;
    this.showCountryList = false;
    this.countryId = countryId;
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
    });
  }

  onSubmit(form: FormGroup) {
    this.descripDisabled = true;

    this.currentTeacherService.updateDescriptionItem({...form.value, countryId: this.countryId })
      .subscribe(() => {
        this.descripDisabled = false;
        this.alertService.setAlert({
          type: this.alertTypes.success,
          text: ModalProperties.saved,
        });
        console.log('Description updated');
    })
  }

  submitVideo() {
    this.videoDisabled = true;
    let newVideo = {
      newVideo: {
        fileName: this.fileName,
        base64Content: this.savedFile.split(',').slice(1).join(','),
      }
    }
            
    this.currentTeacherService.updateVideoItem(newVideo)
      .subscribe(() => {
        this.alertService.setAlert({
          type: this.alertTypes.success,
          text: ModalProperties.saved,
        });
        this.videoDisabled = false;
        console.log('Video updated')
    })
  }
}
