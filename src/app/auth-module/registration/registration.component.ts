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
  declare registForm: FormGroup;
  swap: boolean = false;
  password: string = 'password';
  text: string = 'text';

  constructor(private route: Router, private authServ: AuthService) {}

  ngOnInit(): void {
    this.getForm();
  }

  getForm(): void {
    this.registForm = new FormGroup({
      name: new FormControl(null, Validators.required),
      email: new FormControl(null, Validators.required),
      password: new FormControl(null, Validators.required),
    });
  }

  onSubmit(registForm: FormGroup): void {
    const regist = registForm.value;
    this.route.navigate(['../languages']);
    this.authServ.setRegistration(regist);
  }
}
