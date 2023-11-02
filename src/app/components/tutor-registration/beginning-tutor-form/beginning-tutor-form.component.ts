import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/auth-module/auth.service';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { LeadToSecondStep } from 'src/app/reducers/change-template/change.actions';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';

@Component({
  selector: 'app-beginning-tutor-form',
  templateUrl: './beginning-tutor-form.component.html',
  styleUrls: ['./beginning-tutor-form.component.scss']
})
export class BeginningTutorFormComponent {
   constructor(
    private authService: AuthService,
    private alertService: AlertService,
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>
  ) {}

  Countries = [
    'Ukraine', 'Germany', 'Breat britain', 'Spain'
  ];

  Languages = [
    'Ukrainian', 'German', 'Spanish', 'English'
  ];

  Teaching = [
    'Spanish', 'English'
  ]

  getCounrty(){
    console.log('Country!!');
  }

  alertTypes = AlertType;

  form!: FormGroup;
  countryList!: boolean;
  languageList!: boolean;
  teachingList!:boolean;
  
  disabled: boolean = false;
  rememberMe: boolean = false;

  ngOnInit(): void {
    this.getForm();
  }

  checkBox() {
    this.rememberMe = !this.rememberMe;
  }

  getForm(): void {
    this.form = new FormGroup({
      name: new FormControl(null, [Validators.required, Validators.minLength(2)]),
      surname: new FormControl(null, [Validators.required, Validators.minLength(2)]),
      country: new FormControl(null, Validators.required),
      language: new FormControl(null,  Validators.required),
      teaching: new FormControl(null,  Validators.required)
    });
  }

  onSubmit(form: FormGroup): void {
    const authentication = { ...form.value, rememberMe: this.rememberMe };
    if (form.valid) {
      this.authService.authenticate(authentication).subscribe(
        (data) => {},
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

  
  leadToUploadPhoto() {
    this.store$.dispatch(new LeadToSecondStep())
    this.formSwichService.setFormTutor(TutorFormList.uploadPhoto);
  }
}
