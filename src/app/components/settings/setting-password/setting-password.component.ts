import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { SUCCESS_PASS_CHANGE } from 'src/app/constants/ids-modal-constants';
import { UserSettingsService } from 'src/app/services/user-settings.service';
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
    private settingsServise: UserSettingsService,
    private alertService: AlertService
  ) {}

  onSavePassword(settingPasswordForm: FormGroup): void {
    const newPassword = { ...settingPasswordForm.value };
    console.log(newPassword)
    if (this.settingPasswordForm.valid) {
      this.settingsServise.changePassword(newPassword).subscribe(
        (data) => {
          console.log(data)
          this.alertService.setAlert({
            type: this.alertTypes.success,
            text: SUCCESS_PASS_CHANGE ,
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
