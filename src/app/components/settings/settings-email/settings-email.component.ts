import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-settings-email',
  templateUrl: './settings-email.component.html',
  styleUrls: ['./settings-email.component.scss']
})
export class SettingsEmailComponent {
  settingEmailForm: FormGroup;
  defaultUserData = {
    userEmail: 'Ilona.karpenko98@gmail.com'
  };

  constructor(private formBuilder: FormBuilder) { 
    this.settingEmailForm = this.formBuilder.group ({
      userEmail: [this.defaultUserData.userEmail, [Validators.required, Validators.email]]
    });
  }

  onSaveEmail() {
    if (this.settingEmailForm.valid) {
      console.log('Email was saved');
      this.settingEmailForm.reset();
    }
  }
}
