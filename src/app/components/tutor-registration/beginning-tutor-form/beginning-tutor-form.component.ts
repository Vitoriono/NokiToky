import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { LeadToSecondStep } from 'src/app/reducers/change-template/change.actions';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { UploadFilesService } from 'src/app/services/upload-files.service';

@Component({
  selector: 'app-beginning-tutor-form',
  templateUrl: './beginning-tutor-form.component.html',
  styleUrls: ['./beginning-tutor-form.component.scss'],
})
export class BeginningTutorFormComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
    private uploadFilesService: UploadFilesService
  ) {}

  countryList = ['Ukraine', 'Germany', 'Great Britain', 'Spain'];

  languageList = ['Ukrainian', 'German', 'Spanish', 'English'];

  levelList = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  selectedLanguageList: Array<{ level:string; language:string }>= [];
  form!: FormGroup;
  showCountryList!: boolean;
  showLanguageList!: boolean;
  showLevelList!: boolean;
  showTeachingList!: boolean;
  
  selectedCountry: string = '';
  selectedLanguage: string = '';
  selectedTeaching: string = '';

  index: number | undefined = undefined;
  disabled: boolean = false;
  adult: boolean = false;

  ngOnInit(): void {
    this.getForm();
  }

  checkBox() {
    this.adult = !this.adult;
  }

  getForm(): void {
    this.form = new FormGroup({
      name: new FormControl(null, [Validators.required,Validators.minLength(2)]),
      surname: new FormControl(null, [Validators.required,Validators.minLength(2)]),
    });
  }

  getLanguageValue() {
    const index = this.selectedLanguageList.findIndex(elem => elem.language == this.selectedLanguage)
      if(index == -1){
        this.selectedLanguageList.push({ language: this.selectedLanguage, level: ''});
      }
   }

  getLevelValue(language: string, level: string) {
    this.selectedLanguageList.find((elem) => {
      if (elem.language === language) {
        elem.level  = level;
      }
    });
  }

  getItemIndex(i: number) {
    this.index = i;
  }

  deleteItem(i: number) {
    this.selectedLanguageList.splice(i, 1);
  }

  setCountry(country: string){
    this.selectedCountry = country;
    this.showCountryList = false;
  }

  setLanguage(language: string){
    this.selectedLanguage = language;
    this.showLanguageList = false;
    
  }

  setTeaching(teaching: string){
    this.selectedTeaching = teaching;
    this.showTeachingList = false;
    
  }

  onSubmit(form: FormGroup): void {
    let tutor = {
      ...form.value, 
      country: this.selectedCountry,
      languages: this.selectedLanguageList,
      teaching: this.selectedLanguage,
      adult: this.adult
    }
    this.uploadFilesService.form.append('tutor', JSON.stringify(tutor));

    this.store$.dispatch(new LeadToSecondStep());
    this.formSwichService.setFormTutor(TutorFormList.uploadPhoto);
  }

}
