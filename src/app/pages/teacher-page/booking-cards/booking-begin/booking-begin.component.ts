import { Component } from '@angular/core';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { BookingList } from 'src/app/shared/form-switch/form-list.enum';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { LeadToSecondStep } from 'src/app/reducers/change-template/change.actions';
import { CurrentTeacherService } from 'src/app/services/current-teacher.service';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';

@Component({
  selector: 'app-booking-begin',
  templateUrl: './booking-begin.component.html',
  styleUrls: ['./booking-begin.component.scss']
})
export class BookingBeginComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
    private currentTeacherService: CurrentTeacherService,
    private teacherTegistartion: TeacherRegistrationService,
  ) {}

  languageList: Array<{ id: number; name: string; slug: string; icon: string; }> = [];
  showLanguageList!: boolean;
  languageId!: number;
  selectedLanguage: string = '';
  selectedLogo: string = '';

  currentType!: string;
  currentMessenger!: string;

  ngOnInit(): void {
    this.teacherTegistartion.showOrHideList();
    this.selectedType();
    this.selectedMessenger();

    this.currentTeacherService.getLanguagesAll().subscribe(value => {
      this.languageList = value;
    })
  }

  selectedType() {
    document.addEventListener('click', e => {
      switch((e.target as any).id) {
        case 'trial':
          this.currentType = 'trial'
          break;
        case 'individual':
          this.currentType = 'individual'
          break;
        case 'group':
          this.currentType = 'group'
          break;
      }
    })
  }

  selectedMessenger() {
    document.addEventListener('click', e => {
      switch((e.target as any).id) {
        case 'telegram':
          this.currentMessenger = 'telegram'
          break;
        case 'zoom':
          this.currentMessenger = 'zoom'
          break;
        case 'skype':
          this.currentMessenger = 'skype'
          break;
      }
    })
  }

  setLanguage(language: string, i: number, logo: string) {
    this.languageId = i;
    this.selectedLanguage = language;
    this.selectedLogo = logo.slice(60);
    this.showLanguageList = false;
  }

  nextModal() {
    this.formSwichService.setBookingModal(BookingList.bookingCalendar);
    this.store$.dispatch(new LeadToSecondStep());
  }
}
