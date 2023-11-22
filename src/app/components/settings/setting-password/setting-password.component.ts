import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-setting-password',
  templateUrl: './setting-password.component.html',
  styleUrls: ['./setting-password.component.scss']
})
export class SettingPasswordComponent {
  settingPasswordForm: FormGroup;
  showUserPasswordNew: boolean = false;
  showUserPasswordVerify: boolean = true;

  constructor(private formBuilder: FormBuilder) {
    this.settingPasswordForm = this.formBuilder.group ({
      userNewPassword: ['', [Validators.required, Validators.minLength(9)]],
      userVerifyPassword: ['', [Validators.required]]
    });
  }

  onSavePassword() {
    if (this.settingPasswordForm.valid) {
      const newPassword = this.settingPasswordForm.get('userNewPassword')?.value;
      const verifyPassword = this.settingPasswordForm.get('userVerifyPassword')?.value;
      if (newPassword === verifyPassword) {
        console.log('Paasword was changed');
        this.settingPasswordForm.reset();
      } else {
        console.log('Passwords do not match');
      }

    }
  }

  toggleUserPasswordNew() {
    this.showUserPasswordNew = !this.showUserPasswordNew;
  }

  toggleUserPasswordVerify() {
    this.showUserPasswordVerify = !this.showUserPasswordVerify;
  }
}
