import { Component } from '@angular/core';
import { LanguageUsage } from 'src/app/interfaces/teacher-registration.interface';
import { CurrentTeacherService } from 'src/app/services/current-teacher.service';
import { SelectedLanguage } from 'src/app/interfaces/teacher-settings.interfaces';
import { segmentImgsUrl } from 'src/environments/environment';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';

@Component({
  selector: 'app-languages-taught',
  templateUrl: './languages-taught.component.html',
  styleUrls: ['./languages-taught.component.scss']
})
export class LanguagesTaughtComponent {

  constructor (
    private currentTeacherService: CurrentTeacherService,
    private alertService: AlertService,
    private teacherTegistartion: TeacherRegistrationService
  ) { }

  ngOnInit(): void {
    this.teacherTegistartion.showOrHideList();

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
  languageList: Array<{ id: number; name: string; slug: string; icon: string; }> = [];
  levelList = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  usageList = ['Teaches', 'Talks'];

  selectedLanguageList: Array<SelectedLanguage> = [];

  showLanguageList!: boolean;
  showLevelList!: boolean;
  showUsageList!: boolean;
  showPriceList!: boolean;
  
  selectedLanguage: string = '';
  selectLevels!: number;
  selectUsage!: number;
  selectPrice!: number;
  languageId!: number;
  alertTypes = AlertType;
 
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
    }
  }

  getLevelValue(language: string, level: string, i: number) {
    this.selectedLanguageList.find((elem) => {
      if (elem.languageName === language) {
        elem.level = level;
        elem.touched = true;
      }
    });

    let elem = document.getElementById(`${i}-lng`);
    (elem as any).classList.add('invisible-block');
  }

  getUsageValue(language: string, usage: string, i: number) {
    this.selectedLanguageList.find((elem) => {
      if (elem.languageName === language) {
        elem.usage = usage;
        elem.touched = true;
      }
    });

    let elem = document.getElementById(`${i}-usg`);
    (elem as any).classList.add('invisible-block');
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

  showLevelItems(i: any) {
    let elem = document.getElementById(`${i}-lng`);
    (elem as any).classList.remove('invisible-block');
    (elem as any).classList.add('language-block__list');
  } 
  
  hideLevelItems(i: any) {
    let elem = document.getElementById(`${i}-lng`);
    (elem as any).classList.add('invisible-block');
  }

  showUsageItems(i: number) {
    let elem = document.getElementById(`${i}-usg`);
    (elem as any).classList.remove('invisible-block');
    (elem as any).classList.add('usage-block__list');
  } 
  
  hideUsageItems(i: number) {
    let elem = document.getElementById(`${i}-usg`);
    (elem as any).classList.add('invisible-block');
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
    this.currentTeacherService.deleteLanguageItem(lngId).subscribe(item => {
      console.log('Language deleted: ', item);
    })
  }

  createItem(i: number, lngId: number) {
    this.currentTeacherService.createLanguageItem(this.formatForRequest({...this.selectedLanguageList[i]}))
      .subscribe(() => {
        this.selectedLanguageList.find((elem) => {
          if (elem.languageId === lngId) {
            elem.touched = true;
            elem.create = false;
          }
          this.alertService.setAlert({
            type: this.alertTypes.success,
            text: 'Language saved',
          });
        });
    })
  }

  updateItem(i: number) {
    this.currentTeacherService.updateLanguageItem(this.formatForRequest({...this.selectedLanguageList[i]}))
      .subscribe(item => {
        this.alertService.setAlert({
          type: this.alertTypes.success,
          text: 'Language updated',
        });
        console.log('Language updated', item);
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

