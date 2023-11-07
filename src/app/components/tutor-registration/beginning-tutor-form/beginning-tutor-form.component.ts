import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { LeadToSecondStep } from 'src/app/reducers/change-template/change.actions';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';

@Component({
  selector: 'app-beginning-tutor-form',
  templateUrl: './beginning-tutor-form.component.html',
  styleUrls: ['./beginning-tutor-form.component.scss'],
})
export class BeginningTutorFormComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>
  ) {}

  countryList = ['Ukraine', 'Germany', 'Great Britain', 'Spain'];

  languageList = ['Ukrainian', 'German', 'Spanish', 'English'];

  levelList = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  selectedLanguage: Array<{ level:string; language:string }>= [];
  form!: FormGroup;
  showCountryList!: boolean;
  showLanguageList!: boolean;
  showLevelList!: boolean;
  showTeachingList!: boolean;
  index: number | undefined = undefined;
  disabled: boolean = false;
  rememberMe: boolean = false;

  ngOnInit(): void {
    this.getForm();
  }

  checkBox() {
    this.rememberMe = !this.rememberMe;
  }

  getForm(): void {
    this.form = new FormGroup({
      name: new FormControl(null, [Validators.required,Validators.minLength(2)]),
      surname: new FormControl(null, [Validators.required,Validators.minLength(2)]),
      country: new FormControl(null, Validators.required),
      language: new FormControl(null, Validators.required),
      teaching: new FormControl(null, Validators.required),
    });
  }

  getLanguageValue(value: string) {
    const index = this.selectedLanguage.findIndex(elem => elem.language == value)
      if(index == -1){
        this.selectedLanguage.push({ language: value, level: ''});
      }
   }

  getLevelValue(language: string, level: string) {
    this.selectedLanguage.find((elem) => {
      if (elem.language === language) {
        elem.level  = level;
      }
    });
  }

  getItemIndex(i: number) {
    this.index = i;
  }

  deleteItem(i: number) {
    this.selectedLanguage.splice(i, 1);
  }

  onSubmit(form: FormGroup): void {}

  leadToUploadPhoto() {
    this.store$.dispatch(new LeadToSecondStep());
    this.formSwichService.setFormTutor(TutorFormList.uploadPhoto);
  }
}
