import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { eMailValidator } from 'src/app/shared/e-mail.validator';
import { FormSwichService } from '../form-swich/form-swich.service';
import { FormList } from '../form-swich/form-list.enum';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit {
  constructor(
    private route: Router,
    private authService: AuthService,
    private formSwichSerfice: FormSwichService
  ) {}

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
      this.authService.authenticate(authentication);
    }
    this.disabled = true;
  }

  leadToAuth() {
    this.formSwichSerfice.setForm(FormList.registration);
  }
}
