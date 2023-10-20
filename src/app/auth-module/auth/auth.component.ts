import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { eMailValidator } from 'src/app/shared/e-mail.validator';
import { Modal } from 'bootstrap';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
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
  alertTypes = AlertType;
  form!: FormGroup;
  swap: boolean = false;
  password: string = 'password';
  text: string = 'text';
  disabled: boolean = false;
  rememberMe: boolean = false;

  ngOnInit(): void {
    this.getForm();
    this.modal = new window.bootstrap.Modal(
      document.getElementById('log-in') as HTMLElement
    );
    this.modal.show();
  }

  getForm(): void {
    this.form = new FormGroup({
      email: new FormControl(null, [Validators.required, eMailValidator.email]),
      password: new FormControl(null, Validators.required),
    });
  }

  onSubmit(form: FormGroup): void {
    const authentication = { ...form.value, rememberMe: this.rememberMe };
    if (form.valid) {
      this.authService.authenticate(authentication).subscribe(
        (data) => {},
        (error) => {
          this.alertService.setAlert({type: this.alertTypes.danger, text: error.message});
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
