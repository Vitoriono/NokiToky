import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss']
})
export class ResetPasswordComponent {
  showUserPasswordNew: boolean = false;
  showUserPasswordVerify: boolean = false;
  settingPasswordForm!: FormGroup;

  onSavePassword(settingPasswordForm: FormGroup): void {
    const newPassword = { ...settingPasswordForm.value };
    if (this.settingPasswordForm.valid) {
     
    }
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
}
