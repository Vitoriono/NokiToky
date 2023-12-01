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

  currentUserEmail!: string;

  constructor(private formBuilder: FormBuilder, private currentUserService: CurrentUserService) { 
    this.settingEmailForm = this.formBuilder.group ({
      userEmail: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit() {
    this.currentUserService.getCurrentUserSettings().subscribe(
      (userData) => {
        this.currentUserEmail = userData.email;
        this.settingEmailForm.patchValue({ userEmail: this.currentUserEmail });
      },
      (error) => {
        console.error('Failed to load user data', error);
      }
    );
  }

  onSaveEmail(): void {
    if (this.settingEmailForm.valid) {
      const newEmail = this.settingEmailForm.value.userEmail;

      this.currentUserService.updateCurrentUserEmail(newEmail).subscribe(
        (response) => {
          console.log('Email updated successfully:', response);
          this.currentUserEmail = newEmail;
        },
        (error) => {
          console.error('Error updating email:', error);
        }
      )
    } else {
      console.log('Invalid email');
    }
  }
}
