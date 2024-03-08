import { Component, TemplateRef } from '@angular/core';
import { TeacherAccountEducation } from 'src/app/interfaces/teacher-settings.interfaces';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { dateValidator, groupValidator } from 'src/app/shared/validators/date-validator';
import { ModalsPosition } from 'src/app/constants/modals-position';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { ModalProperties } from 'src/app/constants/alert-messages';
import { AuthService } from 'src/app/auth-module/auth.service';
import { TeachersService } from 'src/app/services/teachers.service';
import { SharedService } from 'src/app/shared/services/shared.service';

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss']
})
export class EducationComponent {
  constructor (
    private formBuilder: FormBuilder, 
    private teacherService: TeachersService,
    private sharedService: SharedService,
    private alertService: AlertService,
    private authService: AuthService
  ) { }

  form: FormGroup = new FormGroup({});
  dateMask = `00${ModalsPosition.inputDivider}00${ModalsPosition.inputDivider}0000`;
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
    this.teacherService.getCurrentTeacherSettings().subscribe(value => {
      this.educationList = value.educations;
    })
  }

  ngOnInit(): void {
    this.authService.showOrHideList();
    this.getCurrentTeacher();
    this.initForm(); 
  }

  closeSettingsModals() {
    this.sharedService.closeSettingsModal();
    this.form.reset({start: '', finish: ''});
  }

  getEducation(i: number, university: string, modalEducationTemplate: TemplateRef<any>) {
    this.sharedService.openSettingsModal(modalEducationTemplate);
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
        start: this.authService.formateDateForShow(this.selectedEducation.start) || '',
        finish: this.authService.formateDateForShow(this.selectedEducation.finish) || '',
      });
    }
  }
  
  createEducation(modalEducationTemplate: TemplateRef<any>) {
    this.sharedService.openSettingsModal(modalEducationTemplate);
    this.selectedEducation = undefined;
    this.form.reset({start: '', finish: ''});
  }

  afterChanged() {
    this.selectedUniversity = 'Choose for edit';
    this.getCurrentTeacher();
    this.closeSettingsModals();
  }

  updateEducation() {
    this.form.value.start = this.authService.formateDate(this.form.value.start);
    this.form.value.finish = this.authService.formateDate(this.form.value.finish);

    let updateForm = {
      id: this.selectedEducation?.id,
      ...this.form.value
    }

    this.teacherService.updateEducationItem(updateForm)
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
      this.teacherService.deleteEducationItem(+this.selectedEducation.id)
        .subscribe(() => {
          this.afterChanged();
        });       
    } else if(!this.selectedEducation && form.valid) {
      form.value.start = this.authService.formateDate(form.value.start);
      form.value.finish = this.authService.formateDate(form.value.finish);

      this.teacherService.createEducationItem(form.value)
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
