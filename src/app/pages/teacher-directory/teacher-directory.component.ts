import {
  Component,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import { Teacher } from '../../interfaces/teacher.interfaces';
import { Router } from '@angular/router';


@Component({
  selector: 'app-teacher-directory',
  templateUrl: './teacher-directory.component.html',
  styleUrls: ['./teacher-directory.component.scss'],
})
export class TeacherDirectoryComponent {
  // These lists should be replaced with data from the backend!

  languageList: Array<string> = [
    'Polish',
    'Spanish',
    'Japanese',
    'Chinese',
    'German',
    'French',
    'Italian',
  ];

  priceList: Array<string> = [
    '50 UAH - 1100 UAH',
    '1100 UAH - 1500 UAH',
    '1500 UAH - 1900 UAH',
    '1900 UAH - 2500 UAH',
  ];

  countryList: Array<string> = ['Ukraine', 'Spanish', 'Japanese'];

  availableList: Array<string> = [
    '07:00',
    '08:00',
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
    '18:00',
    '19:00',
    '20:00',
    '21:00',
    '22:00',
  ];

  specialityList: Array<string> = [
    'English',
    'Polish',
    'Spanish',
    'Japanese',
    'Chinese',
    'German',
    'French',
    'Italian',
  ];

  alsoSpeaksList: Array<string> = ['English', 'Polish', 'German', 'French'];

  moreInfoList: Array<string> = ['info', 'info', 'info', 'info'];

  languageItem: string = 'English';
  priceItem: string = '50 UAH - 1100 UAH';
  countryItem: string = 'Any country';
  availableItem: string = 'Any time';
  specialityItem: string = 'Specialities';
  alsoSpeaksItem: string = 'Also speaks';
  moreInfoItem: string = 'more';

  showLanguageList!: boolean;
  showPriceList!: boolean;
  showCountryList!: boolean;
  showAvailableList!: boolean;
  showSpecialityList!: boolean;
  showAlsoSpeaksList!: boolean;
  showMoreInfoList!: boolean;

  hideCatalogue!: boolean;
  showDropDownList!: boolean;

  teachers: Teacher[] = [];
  totalPages: number = 0;
  currentPage: number = 1;
  pageSize: number = 15;
  visiblePages: (number | string)[] = [];
  visibleTeachers: Teacher[] = [];
  searchValue: string = '';

  @ViewChild('baseFilter', { static: true }) baseFilter!: ElementRef | undefined;

  constructor(
    private teacherServ: TeachersService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.teacherServ.getDataTeachers().subscribe(
      (teachers) => {
        this.teachers = teachers;

        for (let i = 0; i < 10; i++) {
          for (let j = 0; j < 12; j++) {
            this.teachers.push({ ...this.teachers[j] });
          }
          //УДАЛИТЬ ЦИКЛ. Установлен временно для проверки работы пагинации
        }
        this.setPages();
      },
      (error) => {
        console.error('Error fetching teachers', error);
      }
    );
    this.resizePage();
  }

  resizePage() {
    if (window.screen.width <= 377) {
      this.pageSize = 5;
      const inputContainer: HTMLElement | null =
        document.querySelector('.input-container');
      let parentOfList = this.baseFilter?.nativeElement;
      parentOfList!.appendChild(inputContainer);
    }
  }

  hideFooter(hide: boolean) {
    Array.from(document.body.children[0].children).map((item) =>
      item.getAttribute('id') == 'footer' && hide
        ? item.setAttribute('style', 'display: none')
        : item.setAttribute('style', 'display: block')
    );
  }

  getLanguageList() {
    this.showLanguageList = !this.showLanguageList;
    if (
      this.pageSize === 5 &&
      this.showLanguageList &&
      !this.showDropDownList
    ) {
      this.hideCatalogue = true;
      this.hideFooter(this.hideCatalogue);
    } else if (this.showDropDownList) {
      this.hideCatalogue = true;
      this.hideFooter(this.hideCatalogue);
    } else {
      this.hideCatalogue = false;
      this.hideFooter(this.hideCatalogue);
    }
  }

  getPriceList() {
    this.showPriceList = !this.showPriceList;
  }

  getCountryList() {
    this.showCountryList = !this.showCountryList;
  }

  getAvailableList() {
    this.showAvailableList = !this.showAvailableList;
  }

  getSpecialityList() {
    this.showSpecialityList = !this.showSpecialityList;
  }

  getAlsoSpeaksList() {
    this.showAlsoSpeaksList = !this.showAlsoSpeaksList;
  }

  getMoreInfoList() {
    this.showMoreInfoList = !this.showMoreInfoList;
  }

  dropDownList() {
    this.showDropDownList = !this.showDropDownList;
    this.hideFooter(this.showDropDownList);
  }

  applyFilter() {
    this.showDropDownList = !this.showDropDownList;
    this.hideFooter(this.showDropDownList);
  }

  setLanguageItem(language: string) {
    this.languageItem = language;
    this.showLanguageList = false;
    this.hideCatalogue = false;

    if (!this.showDropDownList) {
      this.hideFooter(this.showDropDownList);
    }
  }

  setPriceItem(price: string) {
    this.priceItem = price;
    this.showPriceList = false;
  }

  setCountryItem(country: string) {
    this.countryItem = country;
    this.showCountryList = false;
  }

  setAvailableItem(time: string) {
    this.availableItem = time;
    this.showAvailableList = false;
  }

  setSpecialityItem(speciality: string) {
    this.specialityItem = speciality;
    this.showSpecialityList = false;
  }

  setAlsoSpeaksItem(alsoSpeaks: string) {
    this.alsoSpeaksItem = alsoSpeaks;
    this.showAlsoSpeaksList = false;
  }

  setMoreInfoItem(moreInfo: string) {
    this.moreInfoItem = moreInfo;
    this.showMoreInfoList = false;
  }

  searchByName(): void {
    if (this.searchValue == ''){
      this.setPages()
    }
    else {
    const searchValueLowerCase = this.searchValue.toLowerCase();
    this.visibleTeachers = this.teachers.filter((teacher) =>
      teacher.fullName.toLowerCase().includes(searchValueLowerCase)
    );
  }
  }

  setPages(): void {
    this.searchValue = '';
    this.totalPages = Math.ceil(this.teachers.length / this.pageSize);
    this.visiblePages = [];

    if (this.totalPages <= 5) {
      for (let i = 1; i <= this.totalPages; i++) {
        this.visiblePages.push(i);
      }
    } else {
      this.visiblePages.push(1);
      if (this.currentPage <= 3) {
        for (let i = 2; i <= 4; i++) {
          this.visiblePages.push(i);
        }
        this.visiblePages.push('. . .');
        this.visiblePages.push(this.totalPages);
      } else if (this.currentPage >= this.totalPages - 2) {
        this.visiblePages.push('. . .');
        for (let i = this.totalPages - 3; i <= this.totalPages; i++) {
          this.visiblePages.push(i);
        }
      } else {
        this.visiblePages.push('. . .');
        for (let i = this.currentPage - 1; i <= this.currentPage + 1; i++) {
          this.visiblePages.push(i);
        }
        this.visiblePages.push('. . .');
        this.visiblePages.push(this.totalPages);
      }
    }

    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = Math.min(
      startIndex + this.pageSize - 1,
      this.teachers.length - 1
    );

    this.visibleTeachers = this.teachers.slice(startIndex, endIndex + 1);
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.setPages();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.setPages();
    }
  }

  changePage(page: any): void {
    if (isNaN(page)) return;
    this.currentPage = page;
    this.setPages();
  }

  getTeacherInfo(teacher: Teacher) {
    this.teacherServ.getTeacherDataInfo(teacher);
    this.router.navigate(['/teacher-page']);
  }
}
