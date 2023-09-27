import { Component, OnChanges, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit {
  declare authForm: FormGroup;
  swap: boolean = false;
  password: string = 'password';
  text: string = 'text';

  constructor(private route: Router, private authServ: AuthService) {}

  ngOnInit(): void {
    this.getForm();
  }

  getForm(): void {
    this.authForm = new FormGroup({
      email: new FormControl(null, Validators.required),
      password: new FormControl(null, Validators.required),
    });
  }

  onSubmit(authForm: FormGroup): void {
    let userAuth = authForm.value;

    this.route.navigate(['../']);
  }
}
