import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { eMailValidator } from 'src/app/shared/e-mail.validator';
import { Modal } from 'bootstrap';
import { AlertEnum } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit, OnDestroy {
  constructor(
    private route: Router,
    private authService: AuthService,
    private alertService: AlertService
  ) {}

  modal!: Modal;
  form!: FormGroup;
  swap: boolean = false;
  password: string = 'password';
  text: string = 'text';
  disabled: boolean = false;
  rememberMe: boolean = false;

  alertMessage!: string;
  alertTypes = AlertEnum;

  ngOnInit(): void {
    this.getForm();
    this.modal = new window.bootstrap.Modal(
      document.getElementById('log-in') as HTMLElement
    );
    this.modal.show();
  }

  notice(type: AlertEnum) {
    this.alertService.setAlert({
      type,
      text: this.alertMessage,
    });
  }

  getForm(): void {
    this.form = new FormGroup({
      email: new FormControl(null, [Validators.required, eMailValidator.email]),
      password: new FormControl(null, Validators.required),
    });
  }

  successCase() {
    setTimeout(() => {
      this.route.navigate(['../']);
      this.modal.hide();
    }, 2700);
    this.alertMessage = 'Logged in!';
    return this.notice(this.alertTypes.success);
  }

  onSubmit(form: FormGroup): void {
    const authentication = { ...form.value, rememberMe: this.rememberMe };
    if (form.valid) {
      this.authService.authenticate(authentication).subscribe(
        (data) => {
          this.successCase();
        },
        (error) => {
          this.alertMessage = error.message;
          this.notice(this.alertTypes.danger);
        },
        () => {}
      );
    } else {
      this.disabled = true;
    }
  }

  ngOnDestroy() {
    this.modal.hide();
  }
}
