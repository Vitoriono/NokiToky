import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-regist',
  templateUrl: './regist.component.html',
  styleUrls: ['./regist.component.scss'],
})
export class RegistComponent {
  declare registForm: FormGroup;
  swap: boolean = false;

  constructor(private route: Router, private authServ: AuthService) {}

  ngOnInit(): void {
    this.getForm();
  }

  getForm() {
    this.registForm = new FormGroup({
      name: new FormControl(null, Validators.required),
      email: new FormControl(null, Validators.required),
      password: new FormControl(null, Validators.required),
    });
  }

  onSubmit(registForm: FormGroup) {
    const regist = registForm.value;
    this.route.navigate(['../languages']);
    this.authServ.setRegistration(regist);
  }
}
