
import { Component, TemplateRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { SettingsModalService } from 'src/app/services/settings-modal.service';
import { CurrentTeacherService } from 'src/app/services/current-teacher.service';
import { TeacherAccountCertificates, TeacherAccountEducation } from 'src/app/interfaces/teacher-settings.interfaces';
import { DIVIDER } from 'src/app/constants/tutor-registration.constants';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { dateValidator } from 'src/app/shared/validators/date-validator';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { ModalProperties } from 'src/app/constants/ids-modal-constants';

@Component({
  selector: 'app-certificates',
  templateUrl: './certificates.component.html',
  styleUrls: ['./certificates.component.scss']
})
export class CertificatesComponent {
  
  constructor (
    private formBuilder: FormBuilder, 
    private currentTeacherService: CurrentTeacherService,
    private settingsModalService: SettingsModalService,
    private teacherRegistrationService: TeacherRegistrationService,
    private alertService: AlertService
    ) { }
    
    getCurrentTeacher() {
      this.currentTeacherService.getCurrentTeacherSettings().subscribe(value => {
        this.currentTeacher = value.certificates.reverse();
      })
    }
    
    ngOnInit() {
      this.getCurrentTeacher();
      this.initForm(); 
    }
    
  form: FormGroup = new FormGroup({});
  dateMask = `00${DIVIDER}00${DIVIDER}0000`;
  educationList: Array<TeacherAccountEducation> = [];
  currentTeacher!: Array<TeacherAccountCertificates>;  
  selectedCertificate: any;
  showUniversityList: boolean = false;
  selectedEducation!: TeacherAccountEducation | undefined;
  create: boolean = false;
  alertTypes = AlertType;
  loading: boolean = false;


  deleteCertificate(item: any, event: MouseEvent){
    this.currentTeacherService.deleteCertificatesItem(item.id)
        .subscribe(() => {
          this.getCurrentTeacher();
        }); 
    event.stopPropagation();
  }

  fullScreen(item: any, event: MouseEvent) {
    window.open(item.certificateFile, "_blank");
    event.stopPropagation();
  }

  closeSettingsModals() {
    this.settingsModalService.closeSettingsModal();
    this.form.reset({issueDate: ''});
  }

  initForm() {
    this.form = this.formBuilder.group({
      name: new FormControl('', [Validators.required, Validators.minLength(2)]),
      description: new FormControl('', [Validators.required, Validators.minLength(2)]),
      authority: new FormControl('', [Validators.required, Validators.minLength(2)]),
      issueDate: new FormControl('', [Validators.required, dateValidator.dateValid ]),
      certificateFile: new FormGroup({
        fileName: new FormControl (null,Validators.required),
        base64Content: new FormControl (null,Validators.required),
      })
    });
  }

  getCertificate(certificate: any, modalCertificateTemplate: TemplateRef<any>) {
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
        issueDate: this.teacherRegistrationService.formateDateForShow(this.selectedCertificate.issueDate) || '',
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
    this.form.reset({issueDate: ''});
  }

  updateCertificate() {
    this.form.value.issueDate = this.teacherRegistrationService.formateDate(this.form.value.issueDate);
  
  if(!this.form.value.certificateFile.fileName) {
      let updatedCertificate = {...this.form.value}
        delete updatedCertificate.certificateFile;

      this.currentTeacherService.updateCertificatesItem ({id: this.selectedCertificate.id, ...updatedCertificate})
        .subscribe(() => {
          this.getCurrentTeacher();
          this.closeSettingsModals();
        })    
    } else {
      this.currentTeacherService.updateCertificatesItem ({id: this.selectedCertificate.id, ...this.form.value})
        .subscribe(() => {
          this.alertService.setAlert({
            type: this.alertTypes.success,
            text: ModalProperties.updated,
          });
          this.getCurrentTeacher();
          this.closeSettingsModals();
        }) 
    }
  }

//Submit for Create/Delete

  onSubmit(form: FormGroup){
    if (this.selectedCertificate) {
      this.currentTeacherService.deleteCertificatesItem(+this.selectedCertificate.id)
        .subscribe(() => {
          this.getCurrentTeacher();
          this.closeSettingsModals();
        });       
    } else {
      form.value.issueDate = this.teacherRegistrationService.formateDate(form.value.issueDate);

      this.currentTeacherService.createCertificatesItem(form.value)
        .subscribe(() => {
          this.alertService.setAlert({
            type: this.alertTypes.success,
            text: ModalProperties.saved,
          });
          this.getCurrentTeacher();
          this.closeSettingsModals();
      }); 
    }
  }
}
