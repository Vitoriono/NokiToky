import { Component, OnChanges, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit {
  declare authForm: FormGroup;
  swap: boolean = false;

  constructor(private route: Router) {}

  ngOnInit(): void {
    this.getForm();
  }

  getForm() {
    this.authForm = new FormGroup({
      email: new FormControl(null, Validators.required),
      password: new FormControl(null, Validators.required),
    });
  }

  onSubmit(authForm: FormGroup) {
    const auths = authForm.value;
    this.route.navigate(['../']);
    console.log(auths);
  }
}
