import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { SUCCESS_REGIST_ALERT } from 'src/app/constants/ids-modal-constants';
import { SHIFT_PRICE_INPUT, SHIFT_PRICE_REMOVE } from 'src/app/constants/tutor-registration.constants';
import { ITeacherRegistartion } from 'src/app/interfaces/teacher-registration.interface';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { MoreThanZero } from 'src/app/shared/validators/more-than-zero.validator';

@Component({
  selector: 'app-prices-tutor-form',
  templateUrl: './prices-tutor-form.component.html',
  styleUrls: ['./prices-tutor-form.component.scss']
})
export class PricesTutorFormComponent {
  constructor(
    private teacherRegistrationService: TeacherRegistrationService,
    private alertService: AlertService,
  ) {}

  @Output() newItemEvent = new EventEmitter();

    form!: FormGroup;
    modalX!: number;
    disabled: boolean = false;
    alertTypes = AlertType;

    ngOnInit(): void {
      this.getForm();
    }

    getForm(): void {
      this.form = new FormGroup({
        price: new FormControl(0, [Validators.required, MoreThanZero.priceValid ]),
      });
    }

    addSpaces(event: KeyboardEvent){
      const element: HTMLElement | null = document.getElementById('UAH');
      
        if(event.key === 'Backspace'){
          this.modalX = element?.offsetLeft! - SHIFT_PRICE_REMOVE;
        } else {
          this.modalX = element?.offsetLeft! - SHIFT_PRICE_INPUT;
        }
    }
    
  onSubmit(form: FormGroup){
    let tutorRegistration: ITeacherRegistartion = {
      ...JSON.parse(localStorage.getItem('tutorBeginningDatas') || '{}'),
      languages: JSON.parse(localStorage.getItem('languages') || '{}'),
      photo: JSON.parse(localStorage.getItem('photo') || '{}'),
      ...JSON.parse(localStorage.getItem('certificates') || 'null'),
      ...JSON.parse(localStorage.getItem('educations') || 'null'),
      details: JSON.parse(localStorage.getItem('details') || '{}'),
      scheduleList: JSON.parse(localStorage.getItem('scheduleList') || '{}'),
      price: +form.value.price
    }

    for(let [key, value] of Object.entries(tutorRegistration)){
      if(value == null){
        delete (tutorRegistration as any)[key]
      }
    }

    if (form.valid) {
    this.teacherRegistrationService
      .teacherRegistrate(tutorRegistration).subscribe(
      () => {
        this.alertService.setAlert({
          type: this.alertTypes.success,
          text: SUCCESS_REGIST_ALERT
        })
          localStorage.clear();
          this.newItemEvent.emit();
      },
      (error) => {
        this.alertService.setAlert({
          type: this.alertTypes.danger,
          text: error.message,
        });
      },
      () => {}
    );
    } else {
      this.disabled = true;
    }
  }
}
