import { Component, HostListener } from '@angular/core';
import { TeacherFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { LeadToSecondStep } from 'src/app/reducers/change-template/change.actions';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { LanguageUsage } from 'src/app/interfaces/teacher-registration.interface';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AuthService } from 'src/app/auth-module/auth.service';
import { TeachersService } from 'src/app/services/teachers.service';

@Component({
  selector: 'app-beginning-teacher-form',
  templateUrl: './beginning-teacher-form.component.html',
  styleUrls: ['./beginning-teacher-form.component.scss'],
})
export class BeginningTeacherFormComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
    private alertService: AlertService,
    private authService: AuthService,
    private teachersService: TeachersService
  ) {}


  countryList: Array<{id: number, name: string}> = [];
  languageList: Array<{id: number, name: string, slug: string, icon: string}> = []
  levelList = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  alertTypes = AlertType;
  selectedLanguageList: Array<{
    languageName?: string;
    languageId: number;
    level: string;
    usage: LanguageUsage;
    icon?: string;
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
  selectedIcon: string = '';
  checkLevelList: Array<string> = [];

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

  saveDataInStorage() {
    localStorage.setItem('checkLevel', JSON.stringify(this.checkLevelList));
    localStorage.setItem('savedDatas', JSON.stringify({
      selectLanguage: this.selectedLanguage,
      teachLanguage: this.selectedTeaching
    }))

    localStorage.setItem(
      'teacherBeginningDatas',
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

  parseStorage(key: string) {
    return JSON.parse(localStorage.getItem(key) || 'null');
  }

  setTecherData(countries: Array<{id: number, name: string}>) {
      let savedDatas = this.parseStorage('teacherBeginningDatas')

      if(savedDatas !== null) {
        this.countryId = savedDatas.countryId;
        this.selectedCountry = countries.filter(elem => {
          return elem.id == savedDatas.countryId
        })[0].name;
        this.selectedLanguageList = this.parseStorage('languages');  
        this.checkLevelList = this.parseStorage('checkLevel');  
        this.selectedLanguage = this.parseStorage('savedDatas').selectLanguage;   
        this.selectedTeaching = this.parseStorage('savedDatas').teachLanguage;  
        this.disabled = this.authService.validLanguageList(this.selectedLanguageList, this.checkLevelList);
      }
  }

  ngOnInit(): void {
    this.authService.showOrHideList();
    
    this.teachersService.getCoutriesAll()
      .subscribe(countries => {
        this.countryList = countries
        this.setTecherData(countries);
      })

      this.teachersService.getLanguagesAll()
      .subscribe(languages => {
          this.languageList = languages
      })

    let resizeWindow = window.screen.width;
    this.changeLevelText(resizeWindow);
  }

  changeLevelText(resizeWindow: number) {
    resizeWindow <= 425
      ? (this.languageLevelText = 'lang. lev.')
      : (this.languageLevelText = 'language level');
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
        icon: this.selectedIcon
      });
    }
    this.showLevelList = false;
    this.disabled = this.authService.validLanguageList(this.selectedLanguageList, this.checkLevelList);
  }

  getLevelValue(language: string, level: string) {
    this.selectedLanguageList.find((elem) => {
      if (elem.languageName === language) {
        elem.level = level;
        this.checkLevelList.push(level);
      }
    });
    this.disabled = this.authService.validLanguageList(this.selectedLanguageList, this.checkLevelList);
  }

  itemId!: number;

  showLevel: boolean = false

  showLevels(id: number) {
    this.itemId = id;
    this.showLevelList = !this.showLevelList;
  }
  
  showsHover(i: any) {
    let elem = document.getElementById(`${i}`);
    (elem as any).classList.remove('invisible-block');
    (elem as any).classList.add('language-block__list');
    (elem as any).classList.add('language-block__item');
  }

  showsOut(i: any) {
    let elem = document.getElementById(`${i}`);
    (elem as any).classList.add('invisible-block');
  }

  deleteItem(i: number, languageName: any) {
    this.selectedLanguageList.splice(i, 1);
    this.checkLevelList.splice(i, 1);

    languageName == this.selectedTeaching 
      ? this.selectedTeaching = ''
      : '';
    this.disabled = this.authService.validLanguageList(this.selectedLanguageList, this.checkLevelList);
  }

  setCountry(countryName: string, contryId: number) {
    this.countryId = contryId;
    this.selectedCountry = countryName;
    this.showCountryList = false;
  }

  setLanguage(language: string, id: number, icon: string) {
    this.languageId = id;
    this.selectedLanguage = language;
    this.selectedIcon = icon;
    this.showLanguageList = false;
  }

  setTeaching(teaching: string, id: number) {
    this.teachingId = id;
    this.selectedTeaching = teaching;
    this.showTeachingList = false;
    this.disabled = this.authService.validLanguageList(this.selectedLanguageList, this.checkLevelList);
  }

  teacherSubmit(): void {
    this.authService.validateTeacherRegister(this.selectedLanguageList, this.countryId, this.adult).subscribe(
      (response) => {
          this.selectedLanguageList.map((elem) => {
          
          if (elem.languageId == this.teachingId) {
            elem.usage = LanguageUsage.Teaches;
          } else {
            elem.usage = LanguageUsage.Talks;
          }
        });

        this.saveDataInStorage();
        this.store$.dispatch(new LeadToSecondStep());
        this.formSwichService.setFormTeacher(TeacherFormList.uploadPhoto);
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
