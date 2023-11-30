import { Component, HostListener } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { LeadToSecondStep } from 'src/app/reducers/change-template/change.actions';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { LanguageUsage } from 'src/app/interfaces/teacher-registration.interface';

@Component({
  selector: 'app-beginning-tutor-form',
  templateUrl: './beginning-tutor-form.component.html',
  styleUrls: ['./beginning-tutor-form.component.scss'],
})
export class BeginningTutorFormComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
  ) {}

  countryList = ['Ukraine', 'England', 'Poland'];

  languageList = ['English', 'German', 'French', 'Spanish'];

  levelList = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  savedPersonal = JSON.parse(
    localStorage.getItem('tutorBeginningDatas') || '{}'
  );

  selectedLanguageList: Array<{
    languageName?: string;
    languageId: number;
    level: string;
    usage: LanguageUsage;
  }> = JSON.parse(localStorage.getItem('languages') || '[]');

  resizeWindow!: number;
  languageLevelText!: string;

  form!: FormGroup;
  showCountryList!: boolean;
  showLanguageList!: boolean;
  showLevelList!: boolean;
  showTeachingList!: boolean;

  selectedCountry: string = localStorage.getItem('selectedCountry') || '';
  selectedLanguage: string = '';
  selectedTeaching: string = '';

  countryId!: number;
  languageId!: number;
  teachingId!: number;

  index: number | undefined = undefined;
  adult: boolean = false;
  disabled: boolean = true;

  @HostListener('window:resize', ['$event'])
  onResize(event: any){
    let resizeWindow =  event.target.innerWidth;
    this.changeLevelText(resizeWindow);
  }

  ngOnInit(): void {
    this.getForm();
    let resizeWindow = window.screen.width;
    this.changeLevelText(resizeWindow);
  }

  changeLevelText(resizeWindow: number){
      resizeWindow <= 425 ?
      this.languageLevelText = 'lang. lev.' :
      this.languageLevelText = 'language level';
    }

  saveDataInStorage() {
    localStorage.setItem(
      'tutorBeginningDatas',
      JSON.stringify({
        firstName: this.form.value.firstName,
        lastName: this.form.value.lastName,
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

  getForm(): void {
    this.form = new FormGroup({
      firstName: new FormControl(this.savedPersonal.name, [
        Validators.required,
        Validators.minLength(2),
      ]),
      lastName: new FormControl(this.savedPersonal.surname, [
        Validators.required,
        Validators.minLength(2),
      ]),
    });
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
  }

  getLevelValue(language: string, level: string) {
    this.selectedLanguageList.find((elem) => {
      if (elem.languageName === language) {
        elem.level = level;
      }
    });
    this.saveDataInStorage();
  }

  getItemIndex(i: number) {
    this.index = i;
  }

  deleteItem(i: number) {
    this.selectedLanguageList.splice(i, 1);

    this.selectedLanguageList.length == 0 ?
      this.disabled = true :
      this.disabled = false;
  }

  setCountry(country: string, i: number) {
    this.countryId = ++i;
    localStorage.setItem('selectedCountry', country);
    this.selectedCountry = localStorage.getItem('selectedCountry') || '';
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

    this.selectedLanguageList.length == 0 ?
      this.disabled = true :
      this.disabled = false;
  }

  onSubmit(form: FormGroup): void {
    this.selectedLanguageList.map((elem) => {
      delete elem.languageName;
      if (elem.languageId == this.languageId) {
        elem.usage = LanguageUsage.Teaches;
      }
    });

    this.saveDataInStorage();
    localStorage.removeItem('selectedCountry');

    this.store$.dispatch(new LeadToSecondStep());
    this.formSwichService.setFormTutor(TutorFormList.uploadPhoto);
  }
}
