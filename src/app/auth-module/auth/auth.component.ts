import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { eMailValidator } from 'src/app/shared/validators/e-mail.validator';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { UserFormList } from 'src/app/shared/form-switch/form-list.enum';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit {
  constructor(
    private authService: AuthService,
    private alertService: AlertService,
    private currentUserService: CurrentUserService,
    private formSwichService: FormSwichService,
    private router: Router
  ) {}

  alertTypes = AlertType;

  form!: FormGroup;
  swap: boolean = false;
  password: string = 'password';
  text: string = 'text';
  disabled: boolean = false;
  rememberMe: boolean = false;

  ngOnInit(): void {
    this.getForm();
    this.currentUserService.isLoggedIn();
  }

  @Output() newItemEvent = new EventEmitter();

  checkBox() {
    this.rememberMe = !this.rememberMe;
  }

  getForm(): void {
    this.form = new FormGroup({
      email: new FormControl('joyyrchhn@gmail.com', [Validators.required, eMailValidator.email]),
      password: new FormControl('tutodfgrial', [
        Validators.required,
        Validators.minLength(6),
      ]),
    });
  }

  onSubmit(form: FormGroup): void {
    const authentication = { ...form.value, rememberMe: this.rememberMe };
    if (form.valid) {
      this.authService.authenticate(authentication).subscribe(
        () => {
          this.currentUserService.getCurrentUser()
            .subscribe(user => {
              this.currentUserService.saveCurrentUser(user)
              this.router.navigate(['/personal']);
              this.newItemEvent.emit();
            });
          },
        (error) => {
          this.alertService.setAlert({
            type: this.alertTypes.danger,
            text: error.message,
          });
        },
        () => {}
      );
    } else {
      this.disabled = true;
    }
  }

  leadToAuth() {
    this.formSwichService.setFormUser(UserFormList.registration);
  }
}
