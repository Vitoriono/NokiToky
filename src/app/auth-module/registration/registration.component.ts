import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { eMailValidator } from 'src/app/shared/e-mail.validator';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss'],
})
export class RegistrationComponent {
  constructor(private route: Router, private authService: AuthService) {}

  modal!: Modal;
  form!: FormGroup;
  swap: boolean = false;
  password: string = 'password';
  text: string = 'text';
  disabled: boolean = false;

  ngOnInit(): void {
    this.getForm();
    this.modal = new window.bootstrap.Modal(
      document.getElementById('sign-up') as HTMLElement
    );
    this.modal.show();
  }

  getForm(): void {
    this.form = new FormGroup({
      name: new FormControl(null, Validators.required),
      email: new FormControl(null, [Validators.required, eMailValidator.email]),
      password: new FormControl(null, Validators.required),
    });
  }

  onSubmit(form: FormGroup): void {
    if (form.valid) {
      this.route.navigate(['../languages']);
      this.authService.emitValue(form.value);
      this.modal.hide();
    }
    this.disabled = true;
  }

  ngOnDestroy() {
    this.modal.hide();
  }
}
