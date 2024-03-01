import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { eMailValidator } from 'src/app/shared/validators/e-mail.validator';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { UserFormList } from 'src/app/shared/form-switch/form-list.enum';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { ChangeTurnOnAction } from 'src/app/reducers/change-template/change.actions';
import { ModalProperties } from 'src/app/constants/ids-modal-constants';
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
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
    private router: Router,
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
  }

  @Output() newItemEvent = new EventEmitter();

  checkBox() {
    this.rememberMe = !this.rememberMe;
  }

  getForm(): void {
    this.form = new FormGroup({
      email: new FormControl(null, [Validators.required, eMailValidator.email]),
      password: new FormControl(null, [Validators.required,Validators.minLength(6)]),
    });
  }

  onSubmit(form: FormGroup): void {
    const authentication = { ...form.value, rememberMe: this.rememberMe };

    if (form.valid) {
      localStorage.setItem('duringLogging', 'forRedirect');
      this.authService.authenticate(authentication).subscribe(
        () => {
          this.alertService.setAlert({
            type: this.alertTypes.success,
            text: ModalProperties.successAuthAlert,
          });
          this.store$.dispatch(new ChangeTurnOnAction());
          this.newItemEvent.emit();
          form.reset();
          this.router.navigate(['/personal']);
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

  leadToPassRecovery() {
    this.formSwichService.setFormUser(UserFormList.passRecovery);
  }

}
