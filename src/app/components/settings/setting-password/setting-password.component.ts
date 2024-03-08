import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ModalProperties } from 'src/app/constants/alert-messages';
import { UserService } from 'src/app/services/user.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';

@Component({
  selector: 'app-setting-password',
  templateUrl: './setting-password.component.html',
  styleUrls: ['./setting-password.component.scss'],
})
export class SettingPasswordComponent implements OnInit {
  settingPasswordForm!: FormGroup;
  showCurrentPassword: boolean = false;
  showUserPasswordNew: boolean = false;
  showUserPasswordVerify: boolean = false;
  alertTypes = AlertType;

  constructor(
    private userServise: UserService,
    private alertService: AlertService
  ) {}

  onSavePassword(settingPasswordForm: FormGroup): void {
    const newPassword = { ...settingPasswordForm.value };
    if (this.settingPasswordForm.valid) {
      this.userServise.changePassword(newPassword).subscribe(
        (data) => {
          this.alertService.setAlert({
            type: this.alertTypes.success,
            text: ModalProperties.success ,
          });
        }
      );
    }
  }

  getSettingPasswordForm(){
    this.settingPasswordForm = new FormGroup({
      currentPassword: new FormControl('', [Validators.required]),
      newPassword: new FormControl('', [Validators.required, Validators.minLength(6)]),
      confirmNewPassword: new FormControl('', [Validators.required, Validators.minLength(6)]),
    });
  }

  ngOnInit(): void {
    this.getSettingPasswordForm();
  }

  togglePasswordField(field: string) {
    switch (field) {
      case 'current':
        this.showCurrentPassword = !this.showCurrentPassword;
        break;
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
}
