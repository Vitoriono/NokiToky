import { Component, TemplateRef } from '@angular/core';
import { LanguagesAccountSettings } from 'src/app/interfaces/user-settings.interfaces'; 
import { LanguageUsage } from 'src/app/interfaces/teacher-registration.interface';
import { CurrentTeacherService } from 'src/app/services/current-teacher.service';
import { SelectedLanguage, TeacherAccountEducation } from 'src/app/interfaces/teacher-settings.interfaces';
import { segmentImgsUrl } from 'src/environments/environment';
import { SettingsModalService } from 'src/app/services/settings-modal.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { dateValidator } from 'src/app/shared/validators/date-validator';
import { DIVIDER } from 'src/app/constants/tutor-registration.constants';

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss']
})
export class EducationComponent {
  constructor (
    private formBuilder: FormBuilder, 
    private currentTeacherService: CurrentTeacherService,
    private settingsModalService: SettingsModalService
  ) { }


  form: FormGroup = new FormGroup({});
  dateMask = `00${DIVIDER}00${DIVIDER}0000`;

  ngOnInit(): void {
    this.currentTeacherService.getCurrentTeacherSettings().subscribe(value => {
      this.educationList = value.educations;
      
      console.log(this.educationList);
    })

    this.initForm(); 
  }


  initForm() {
    this.form = this.formBuilder.group({
      university: new FormControl('', [Validators.required, Validators.minLength(2)]),
      degree: new FormControl('', [Validators.required, Validators.minLength(2)]),
      specialty: new FormControl('', [Validators.required, Validators.minLength(2)]),
      start: new FormControl('', [Validators.required, dateValidator.dateValid ]),
      finish: new FormControl('', [Validators.required, dateValidator.dateValid ]),
    });
  }



  educationList: Array<TeacherAccountEducation> = [];
  educationId!: number;
  selectedEducation: string = '';

  getEducation(i: number, university: string) {
     this.educationId = i;
     this.selectedEducation = university;
    
    this.showLanguageList = false;
  }

  openDeleteAccountModal(deleteAccountModal: TemplateRef<any>) {
    this.settingsModalService.openSettingsModal(deleteAccountModal);
  }


  closeSettingsModals() {
    this.settingsModalService.closeSettingsModal();
  }

  onSubmit(form: any){

  }






  // My code End



  // segmentUrl: string = `${segmentImgsUrl}`;
  // selectedLogo: string = '';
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
  selectedTeaching: string = '';

  // languageId!: number;
  
  selectLevels!: number;
  selectUsage!: number;
  selectPrice!: number;

  index: number = 0;





 
  // getLanguageValue() {
  //   const index = this.selectedLanguageList.findIndex(
  //     (elem) => elem.languageName == this.selectedLanguage
  //   );
  //   if (index == -1) {
  //     this.selectedLanguageList.push({
  //       languageName: this.selectedLanguage,
  //       languageId: this.languageId,
  //       level: 'A1',
  //       usage: 'Talks',
  //       icon: this.selectedLogo,
  //       price: 0,
  //       touched: false,
  //       create: true
  //     });

  //     console.log(this.selectedLanguageList);
  //   }
  // }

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
      .subscribe((x: any) => {
        console.log(x);
    })
  }



  teacherSubmit(): void {
    // this.selectedLanguageList.map((elem) => {
    //   delete elem.languageName;
    //   if (elem.languageId == this.languageId) {
    //     elem.usage = LanguageUsage.Teaches;
    //   }
    // });
  }
}
