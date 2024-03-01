import { Component, TemplateRef } from '@angular/core';
import { CurrentTeacherService } from 'src/app/services/current-teacher.service';
import { TeacherAccountEducation } from 'src/app/interfaces/teacher-settings.interfaces';
import { SettingsModalService } from 'src/app/services/settings-modal.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { dateValidator, groupValidator } from 'src/app/shared/validators/date-validator';
import { DIVIDER } from 'src/app/constants/tutor-registration.constants';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { ModalProperties } from 'src/app/constants/ids-modal-constants';

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss']
})
export class EducationComponent {
  constructor (
    private formBuilder: FormBuilder, 
    private currentTeacherService: CurrentTeacherService,
    private settingsModalService: SettingsModalService,
    private teacherRegistrationService: TeacherRegistrationService,
    private alertService: AlertService
  ) { }

  form: FormGroup = new FormGroup({});
  dateMask = `00${DIVIDER}00${DIVIDER}0000`;
  educationList: Array<TeacherAccountEducation> = [];
  selectedUniversity: string = '';
  showUniversityList: boolean = false;
  selectedEducation!: TeacherAccountEducation | undefined;
  create: boolean = false;
  disabled: boolean = true;
  alertTypes = AlertType;
  
  initForm() {
    this.form = this.formBuilder.group({
      university: new FormControl('', [Validators.required, Validators.minLength(2)]),
      degree: new FormControl('', [Validators.required, Validators.minLength(2)]),
      specialty: new FormControl('', [Validators.required, Validators.minLength(2)]),
      start: new FormControl('', [Validators.required, dateValidator.dateValid ]),
      finish: new FormControl('', [Validators.required, dateValidator.dateValid ]),
    }, 
    { validators: groupValidator });
  }

  getCurrentTeacher() {
    this.currentTeacherService.getCurrentTeacherSettings().subscribe(value => {
      this.educationList = value.educations;
    })
  }

  ngOnInit(): void {
    this.teacherRegistrationService.showOrHideList();
    this.getCurrentTeacher();
    this.initForm(); 
  }

  closeSettingsModals() {
    this.settingsModalService.closeSettingsModal();
    this.form.reset({start: '', finish: ''});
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

  afterChanged() {
    this.selectedUniversity = 'Choose for edit';
    this.getCurrentTeacher();
    this.closeSettingsModals();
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
        this.alertService.setAlert({
          type: this.alertTypes.success,
          text: ModalProperties.updated,
        });
        this.afterChanged();
      })
  }

//Submit for Create/Delete;

  onSubmit(form: FormGroup){
    if (this.selectedEducation && form.valid) {
      this.currentTeacherService.deleteEducationItem(+this.selectedEducation.id)
        .subscribe(() => {
          this.afterChanged();
        });       
    } else if(!this.selectedEducation && form.valid) {
      form.value.start = this.teacherRegistrationService.formateDate(form.value.start);
      form.value.finish = this.teacherRegistrationService.formateDate(form.value.finish);

      this.currentTeacherService.createEducationItem(form.value)
        .subscribe(() => {
          this.alertService.setAlert({
            type: this.alertTypes.success,
            text: ModalProperties.saved,
          });
          this.afterChanged();
      }); 
    }
  }
}
