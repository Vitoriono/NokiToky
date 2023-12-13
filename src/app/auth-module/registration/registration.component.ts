import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { eMailValidator } from 'src/app/shared/validators/e-mail.validator';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { UserFormList } from 'src/app/shared/form-switch/form-list.enum';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss'],
})
export class RegistrationComponent {
  constructor(
    private authService: AuthService,
    private formSwichService: FormSwichService,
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
      firstName: new FormControl(null, Validators.required),
      lastName: new FormControl(null, Validators.required),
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
      this.authService.registrate(registration).subscribe(
        (data) => {
          this.authService.setRegistration({
            ...form.value,
            rememberMe: this.rememberMe,
          });
          this.formSwichService.setFormUser(UserFormList.languages);
        }
    )}
    this.disabled = true;
  }

  leadToRegistration() {
    this.formSwichService.setFormUser(UserFormList.authentication);
  }
}
