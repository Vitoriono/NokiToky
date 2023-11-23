import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CurrentUserService } from 'src/app/services/current-user.service';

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

  constructor(private formBuilder: FormBuilder, private currentUserService: CurrentUserService) { 
    this.settingEmailForm = this.formBuilder.group ({
      userEmail: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit() {
    this.currentUserService.getCurrentUserSettings().subscribe(
      (userData) => {
        this.settingEmailForm.get('userEmail')?.setValue(userData.email);
      },
      (error) => {
        console.error('Failed to load user data', error);
      }
    );
  }

  onSaveEmail() {
    if (this.settingEmailForm.valid) {
      console.log('Email was saved');
      this.settingEmailForm.reset();
    }
  }
}
