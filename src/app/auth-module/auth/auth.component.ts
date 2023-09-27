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
      let authenticate = form.value;
      this.route.navigate(['../']);
    }
    this.disabled = true;
  }
}
