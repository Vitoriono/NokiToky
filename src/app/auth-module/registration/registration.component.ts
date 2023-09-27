import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss'],
})
export class RegistrationComponent {
  form!: FormGroup;
  swap: boolean = false;
  password: string = 'password';
  text: string = 'text';
  disabled: boolean = false;

  constructor(private route: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.getForm();
  }

  getForm(): void {
    this.form = new FormGroup({
      name: new FormControl(null, Validators.required),
      email: new FormControl(null, [
        Validators.required,
        Validators.pattern(
          /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/
        ),
      ]),
      password: new FormControl(null, Validators.required),
    });
  }

  onSubmit(form: FormGroup): void {
    if (form.valid) {
      this.route.navigate(['../languages']);
      this.authService.setRegistration(form.value);
    }
    this.disabled = true;
  }
}
