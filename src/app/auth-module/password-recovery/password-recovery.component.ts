import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { eMailValidator } from 'src/app/shared/validators/e-mail.validator';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { UserFormList } from 'src/app/shared/form-switch/form-list.enum';
@Component({
  selector: 'app-password-recovery',
  templateUrl: './password-recovery.component.html',
  styleUrls: ['./password-recovery.component.scss']
})
export class PasswordRecoveryComponent implements OnInit{
  constructor(
    private authService: AuthService,
    private formSwichService: FormSwichService,
    private alertService: AlertService
  ) {}
  alertTypes = AlertType;
  form!: FormGroup;
  formValid: boolean = false;
  disabled: boolean = false;
  ngOnInit(): void {
    this.getForm();
  }
  getForm(): void {
    this.form = new FormGroup({
      email: new FormControl(null, [Validators.required, eMailValidator.email]),
    });
  }

  changeFormStatus(){
    this.formValid = !this.formValid
  }

  onSubmit(form: FormGroup): void {
    const passwordRecovery = { ...form.value};
    if (form.valid) {
      this.authService.passwordRecovery(passwordRecovery).subscribe(
        (data) => {
          this.changeFormStatus()
        },
        (error) => {
          this.alertService.setAlert({
            type: this.alertTypes.danger,
            text: error.message,
          });
        },
        () => {}
      );
    }
    this.disabled = true;
  }
  leadToRegistration() {
    this.formSwichService.setFormUser(UserFormList.authentication);
  }
}