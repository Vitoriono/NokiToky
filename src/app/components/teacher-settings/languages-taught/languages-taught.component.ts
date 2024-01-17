import { Component } from '@angular/core';
import { LanguagesAccountSettings } from 'src/app/interfaces/user-settings.interfaces';; 
import { LanguageUsage } from 'src/app/interfaces/teacher-registration.interface';
import { CurrentTeacherService } from 'src/app/services/current-teacher.service';
import { SelectedLanguage } from 'src/app/interfaces/teacher-settings.interfaces';
import { segmentImgsUrl } from 'src/environments/environment';

@Component({
  selector: 'app-languages-taught',
  templateUrl: './languages-taught.component.html',
  styleUrls: ['./languages-taught.component.scss']
})
export class LanguagesTaughtComponent {
  
  constructor (
    private currentTeacherService: CurrentTeacherService,
  ) { }

  ngOnInit(): void {
    this.currentTeacherService.getCurrentTeacherSettings().subscribe(value => {
      let languageValue = value.languages;
      let keys = ['languageId', 'languageName', 'slug', 'icon', 'price', 'level', 'usage'];
      (this.selectedLanguageList as any) = languageValue.map((n: any) => Object.fromEntries(Object.values(n).map((v, i) => [ keys[i], v ])));
    })

    this.currentTeacherService.getLanguagesAll().subscribe(value => {
      this.languageList = value;
    })
  }

  segmentUrl: string = `${segmentImgsUrl}`;
  selectedLogo: string = '';
  languageList: Array<LanguagesAccountSettings> = [];
  levelList = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  usageList = ['Teaches', 'Talks'];

  selectedLanguageList: Array<SelectedLanguage> = [];

  languageLevelText!: string;

  showCountryList!: boolean;
  showLanguageList!: boolean;
  showLevelList!: boolean;
  showTeachingList!: boolean;
  showUsageList!: boolean;
  showPriceList!: boolean;

  selectedCountry: string = '';
  selectedLanguage: string = '';
  selectedTeaching: string = '';

  languageId!: number;
  
  selectLevels!: number;
  selectUsage!: number;
  selectPrice!: number;

  index: number = 0;
 
  getLanguageValue() {
    const index = this.selectedLanguageList.findIndex(
      (elem) => elem.languageName == this.selectedLanguage
    );
    if (index == -1) {
      this.selectedLanguageList.push({
        languageName: this.selectedLanguage,
        languageId: this.languageId,
        level: 'A1',
        usage: 'Talks',
        icon: this.selectedLogo,
        price: 0,
        touched: false,
        create: true
      });

      console.log(this.selectedLanguageList);
    }
  }

  getLevelValue(language: string, level: string) {
    this.selectedLanguageList.find((elem) => {
      if (elem.languageName === language) {
        elem.level = level;
        elem.touched = true;
      }
    });
  }

  getUsageValue(language: string, usage: string) {
    this.selectedLanguageList.find((elem) => {
      if (elem.languageName === language) {
        elem.usage = usage;
        elem.touched = true;
      }
    });
  }

  getPriceValue(language: string, event: any) {
    this.selectedLanguageList.find((elem) => {
      if (elem.languageName === language) {
        elem.price = event.target.value;
        elem.touched = true;
      }
    });
  }

  
  showLevels(id: any) {
    this.showLevelList = !this.showLevelList;
    this.selectLevels = id;
  }

  showUsage(id: any) {
    this.showUsageList = !this.showUsageList;
    this.selectUsage = id;
  }

  showPrice(id: any) {
    this.showPriceList = !this.showPriceList;
    this.selectPrice = id;
  }

  
  formatForRequest(languageItem: SelectedLanguage){
    delete languageItem.create;
    delete languageItem.icon;
    delete languageItem.languageName;
    delete languageItem.touched;
    
    return languageItem;
  }
  
  deleteItem(i: number, lngId: number) {
    this.selectedLanguageList.splice(i, 1);
    this.currentTeacherService.deleteLanguageItem(lngId).subscribe(x => {
      console.log(x);
    })
  }

  createItem(i: number, lngId: number) {
    this.currentTeacherService.createLanguageItem(this.formatForRequest({...this.selectedLanguageList[i]}))
      .subscribe(x => {
        console.log(x);

        this.selectedLanguageList.find((elem) => {
          if (elem.languageId === lngId) {
            elem.touched = true;
            elem.create = false;
            console.log(this.currentTeacherService);
          }
        });
    })
  }

  updateItem(i: number) {
    this.currentTeacherService.updateLanguageItem(this.formatForRequest({...this.selectedLanguageList[i]}))
      .subscribe(x => {
        console.log(x);
    })
  }

  setLanguage(language: string, i: number, logo: string) {
    this.languageId = i;
    this.selectedLanguage = language;
    this.selectedLogo = logo.slice(60);
    this.showLanguageList = false;
  }

  teacherSubmit(): void {
    this.selectedLanguageList.map((elem) => {
      delete elem.languageName;
      if (elem.languageId == this.languageId) {
        elem.usage = LanguageUsage.Teaches;
      }
    });
  }
}

