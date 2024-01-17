import { Component, HostListener } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { LeadToSecondStep } from 'src/app/reducers/change-template/change.actions';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { LanguageUsage, ValiadateTeacher } from 'src/app/interfaces/teacher-registration.interface';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';

@Component({
  selector: 'app-beginning-tutor-form',
  templateUrl: './beginning-tutor-form.component.html',
  styleUrls: ['./beginning-tutor-form.component.scss'],
})
export class BeginningTutorFormComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
    private teacherRegistrationService: TeacherRegistrationService,
    private alertService: AlertService,
  ) {}

  countryList = ['Japan', 'England', 'Poland', 'Ukraine'];

  languageList = ['English', 'German', 'French', 'Spanish'];

  levelList = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  alertTypes = AlertType;
  selectedLanguageList: Array<{
    languageName?: string;
    languageId: number;
    level: string;
    usage: LanguageUsage;
  }> = [];

  resizeWindow!: number;
  languageLevelText!: string;

  showCountryList!: boolean;
  showLanguageList!: boolean;
  showLevelList!: boolean;
  showTeachingList!: boolean;

  selectedCountry: string = '';
  selectedLanguage: string = '';
  selectedTeaching: string = '';

  countryId!: number;
  languageId!: number;
  teachingId!: number;

  index: number = 0;
  adult: boolean = false;
  disabled: boolean = true;

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    let resizeWindow = event.target.innerWidth;
    this.changeLevelText(resizeWindow);
  }

  ngOnInit(): void {
    let resizeWindow = window.screen.width;
    this.changeLevelText(resizeWindow);
  }

  changeLevelText(resizeWindow: number) {
    resizeWindow <= 425
      ? (this.languageLevelText = 'lang. lev.')
      : (this.languageLevelText = 'language level');
  }

  saveDataInStorage() {
    localStorage.setItem(
      'tutorBeginningDatas',
      JSON.stringify({
        countryId: this.countryId,
        isAdult: this.adult,
      })
    );
    localStorage.setItem(
      'languages',
      JSON.stringify(this.selectedLanguageList)
    );
  }

  checkBox() {
    this.adult = !this.adult;
  }

  getLanguageValue() {
    const index = this.selectedLanguageList.findIndex(
      (elem) => elem.languageName == this.selectedLanguage
    );
    if (index == -1) {
      this.selectedLanguageList.push({
        languageName: this.selectedLanguage,
        languageId: this.languageId,
        level: '',
        usage: LanguageUsage.Talks,
      });
    }
    this.showLevelList = false;
  }

  getLevelValue(language: string, level: string) {
    this.selectedLanguageList.find((elem) => {
      if (elem.languageName === language) {
        elem.level = level;
      }
    });
    this.showLevelList = true;
  }

  showLevels() {
    this.showLevelList = !this.showLevelList;
  }

  deleteItem(i: number) {
    this.selectedLanguageList.splice(i, 1);

    this.selectedLanguageList.length == 0
      ? (this.disabled = true)
      : (this.disabled = false);
  }

  setCountry(country: string, i: number) {
    this.countryId = ++i;
    this.selectedCountry = country;
    this.showCountryList = false;
  }

  setLanguage(language: string, i: number) {
    this.languageId = ++i;
    this.selectedLanguage = language;
    this.showLanguageList = false;
  }

  setTeaching(teaching: string, i: number) {
    this.teachingId = ++i;
    this.selectedTeaching = teaching;
    this.showTeachingList = false;

    this.selectedLanguageList.length == 0
      ? (this.disabled = true)
      : (this.disabled = false);
  }

  validateTeacherData() {
    return {
      countryId: this.countryId,
      isAdult: this.adult,
      languages: this.selectedLanguageList
    }
  }

  teacherSubmit(): void {
    this.teacherRegistrationService.validateTeacherRegister(this.validateTeacherData() as ValiadateTeacher).subscribe(
      (response) => {
        this.selectedLanguageList.map((elem) => {
          delete elem.languageName;
          if (elem.languageId == this.languageId) {
            elem.usage = LanguageUsage.Teaches;
          }
        });
        this.saveDataInStorage();
        this.store$.dispatch(new LeadToSecondStep());
        this.formSwichService.setFormTutor(TutorFormList.uploadPhoto);
      },
      (error) => {
        console.log(error.message)

        this.alertService.setAlert({
          type: this.alertTypes.danger,
          text: error.message,
        });
      },
      () => {}
    )
   }
}
