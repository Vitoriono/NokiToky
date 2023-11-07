import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { eMailValidator } from 'src/app/shared/e-mail.validator';
import { FormSwichService } from '../form-swich/form-swich.service';
import { FormList } from '../form-swich/form-list.enum';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss'],
})
export class RegistrationComponent {
  constructor(
    private authService: AuthService,
    private formSwichService: FormSwichService,
    private alertService: AlertService
  ) {}

  alertTypes = AlertType;

  form!: FormGroup;
  swap: boolean = false;
  password: string = 'password';
  text: string = 'text';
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
      fullName: new FormControl(null, Validators.required),
      email: new FormControl(null, [Validators.required, eMailValidator.email]),
      password: new FormControl(null, [
        Validators.required,
        Validators.minLength(6),
      ]),
    });
  }

  onSubmit(form: FormGroup): void {
    const registration = { ...form.value, rememberMe: this.rememberMe };
    if (form.valid) {
      this.authService.setRegistration({
        ...form.value,
        rememberMe: this.rememberMe,
      });

      console.log(registration);
      this.authService.registrate(registration).subscribe(
        (data) => {
          console.log(data)
        },
        (error) => {
          this.alertService.setAlert({
            type: this.alertTypes.danger,
            text: error.message,
          });
        },
        () => {}
      );
      this.formSwichService.setForm(FormList.languages);
    }
    this.disabled = true;
  }

  leadToRegistration() {
    this.formSwichService.setForm(FormList.authentication);
  }
}
