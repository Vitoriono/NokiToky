import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserTimezone, UserAccountSettings, UserLanguage, UserPhoneCode } from 'src/app/interfaces/user-settings.interfaces';
import { UserSettingsService } from 'src/app/services/user-settings.service';

@Component({
  selector: 'app-settings-account',
  templateUrl: './settings-account.component.html',
  styleUrls: ['./settings-account.component.scss']
})
export class SettingsAccountComponent implements OnInit {

  userAccountSettings: UserAccountSettings;
  settingAccountForm!: FormGroup;
  userTimezones: UserTimezone[] = [];
  userLanguages: UserLanguage[] = [];
  userPhoneCodes: UserPhoneCode[] = [];

  constructor(private formBuilder: FormBuilder, private userSettingsService: UserSettingsService) { 
    this.userAccountSettings = {
      userFirstName: 'John',
      userLastName: 'Doe',
      userCountryFlag: 'US',
      userPhonePrefix: '+1',
      userPhoneNumber: '0983543478',
      userPhoneCode: { id: 1, phonePrefix: '+38', countryFlag: 'EN' },
      userTimezone: 'GMT',
      userLanguage: 'en',
      userPhoto: '../../../../assets/images/account-settings-photo.png'
    };
  }

  ngOnInit() {
    this.initForm();
    this.loadUserTimezones();
    this.loadUserLanguages();
    this.loadUserPhoneCodes();
  }

  initForm() {
    this.settingAccountForm = this.formBuilder.group({
      userFirstName: [this.userAccountSettings.userFirstName || '', Validators.required],
      userlastName: [this.userAccountSettings.userLastName || '', Validators.required],
      userPhoneNumber: [this.userAccountSettings.userPhoneNumber || '', Validators.required],
      userPhoneCode: [this.userAccountSettings.userPhoneCode || null, Validators.required],
      userTimezone: [this.userAccountSettings.userTimezone || null, Validators.required],
      userLanguage: [this.userAccountSettings.userLanguage || null, Validators.required],
      userPhoto: [this.userAccountSettings.userPhoto || '', Validators.required],
    });
  }

  onFileSelected(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    if (inputElement && inputElement.files && inputElement.files.length > 0) {
      const file = inputElement.files[0];
      this.userAccountSettings.userPhoto = URL.createObjectURL(file);
    }
  }


  loadUserTimezones() {
    this.userTimezones = this.userSettingsService.getUserTimezones();
  }

  loadUserLanguages() {
    this.userLanguages = this.userSettingsService.getUserLanguages();
  }

  loadUserPhoneCodes() {
    this.userPhoneCodes = this.userSettingsService.getUserPhoneCodes();
  }
  
}
