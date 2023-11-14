import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { eMailValidator } from 'src/app/shared/e-mail.validator';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { UserFormList } from 'src/app/shared/form-switch/form-list.enum';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit {
  constructor(
    private authService: AuthService,
    private alertService: AlertService,
    private formSwichService: FormSwichService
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
      email: new FormControl(null, [Validators.required, eMailValidator.email]),
      password: new FormControl(null, [
        Validators.required,
        Validators.minLength(6),
      ]),
    });
  }

  onSubmit(form: FormGroup): void {
    const authentication = { ...form.value, rememberMe: this.rememberMe };

    if (form.valid) {
      this.authService.authenticate(authentication).subscribe(
        (data) => {
          this.authService.getCurrentUser().subscribe((userinfo) => {
            console.log(userinfo);
          });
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

  leadToAuth() {
    this.formSwichService.setFormUser(UserFormList.registration);
  }

  leadToPassRecovery() {
    this.formSwichService.setFormUser(UserFormList.passRecovery);
  }
}
