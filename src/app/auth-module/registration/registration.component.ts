import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { eMailValidator } from 'src/app/shared/e-mail.validator';
import { FormSwichService } from '../form-swich/form-swich.service';
import { FormList } from '../form-swich/form-list.enum';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss'],
})
export class RegistrationComponent {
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
      fullName: new FormControl(null, Validators.required),
      email: new FormControl(null, [Validators.required, eMailValidator.email]),
      password: new FormControl(null, [
        Validators.required,
        Validators.minLength(6),
      ]),
    });
  }

  onSubmit(form: FormGroup): void {
    if (form.valid) {
      this.authService.setRegistration({
        ...form.value,
        rememberMe: this.rememberMe,
      });
      this.formSwichSerfice.setForm(FormList.languages);
    }
    this.disabled = true;
  }

  leadToRegistration() {
    this.formSwichSerfice.setForm(FormList.authentication);
  }
}
