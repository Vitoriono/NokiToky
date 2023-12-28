import { Component , OnInit } from '@angular/core';
import { ActivatedRoute} from '@angular/router';
import { AuthService } from '../auth.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
})
export class ResetPasswordComponent implements OnInit {
  tokenValid: boolean = true;
  showUserPasswordNew: boolean = false;
  showUserPasswordVerify: boolean = false;
  form!: FormGroup;
  token: string = '';
  currentEmail: string = '';
  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router,
  ) {}

  getForm(): void {
    this.form = new FormGroup({
      password: new FormControl(null, [Validators.required,Validators.minLength(6)]),
      confirmPassword: new FormControl(null, [Validators.required,Validators.minLength(6)]),
    });
  }

  onSubmit(form: FormGroup): void {
    let userData = { ...form.value};
    userData.email = this.currentEmail;
    userData.token = this.token;

    if (form.valid) {
      this.authService.resetPassword(userData).subscribe(
        (data) => {
          this.router.navigate(['/']);
        },
        (error) => {
        },
        () => {}
      );
    }
  }

  validateToken(email: string, token: string){
    const userData = {
      email: email,
      token: token,
    }

    this.authService.validateToken(userData).subscribe(
        (data) => {
          if(data === false){
          this.tokenValid = !this.tokenValid
        }
        })
  }

  togglePasswordField(field: string) {
    switch (field) {
      case 'new':
        this.showUserPasswordNew = !this.showUserPasswordNew;
        break;
      case 'verify':
        this.showUserPasswordVerify = !this.showUserPasswordVerify;
        break;
      default:
        break;
    }
  }

  ngOnInit(): void {
    this.getForm();
    this.route.queryParams.subscribe((params) => {
      this.token = params['token'];
      this.currentEmail = params['email'];
    });
    this.validateToken(this.currentEmail, this.token)
  }
}
