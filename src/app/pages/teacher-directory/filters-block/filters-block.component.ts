import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';
import { Teacher } from 'src/app/interfaces/teacher.interfaces';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { TeachersService } from 'src/app/services/teachers.service';
import { SharedService } from 'src/app/shared/services/shared.service';
import { baseURL } from 'src/environments/environment';

@Component({
  selector: 'app-filters-block',
  templateUrl: './filters-block.component.html',
  styleUrls: ['./filters-block.component.scss']
})
export class FiltersBlockComponent {
   constructor(
    private teacherServ: TeachersService, 
    private sharedService: SharedService,
    private teacherRegistrateService: TeacherRegistrationService
  ) {}

   @ViewChild('baseFilter', { static: true }) baseFilter!: ElementRef  | undefined;

   languageList!: Array<{
      id: number;
      name: string;
      slug: string;
      icon: string;
    }>;

  priceList: Array<string> = [
    '0.00 USD - 3.00 USD',
    '3.00 USD - 6.00 USD',
    '6.00 USD - 12.00 USD',
    '12.00 USD - 20.00 USD',
    '25.00 USD - 50.00 USD',
    '100.00 USD - 200.00 USD',
    '200.00 USD - 500.00 USD',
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

  moreInfoList: Array<string> = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'Native'];

  languageItem: string = 'English';
  priceItem: string = '0.00 USD - 3.00 USD';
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

  searchForm!: FormControl;
  searchRequest: string = `${baseURL}teachers/page?`;

  phraze: string = '';
  languageId: number | string = '';
  languageLevel: string = '';
  resizeWindow: number = window.screen.width;

  @Output() hideCatalogueEvent = new EventEmitter<boolean>();
  @Output() showDropDownEvent = new EventEmitter<boolean>();
  @Output() filtersApplyEvent = new EventEmitter<Array<Teacher>>();
  @Input() visibleTeachers!: Array<Teacher>;
  
  resizePage() {
    if (window.screen.width <= 377) {
      const inputContainer: HTMLElement | null =
        document.querySelector('.input-container');
      let parentOfList = this.baseFilter?.nativeElement;
      parentOfList!.appendChild(inputContainer);
    }
  }

  searchByName(): void {
    this.searchForm = new FormControl();
    this.searchForm.valueChanges
      .pipe(
        map((value) => {
          
          return value;
        }),
        debounceTime(700),
        distinctUntilChanged()
      )
      .subscribe((name) => {
        console.log(name);
        if(name == ''){
          return
        }
        this.phraze = name;
        this.teacherServ
          .filterTeachers(name, (this.languageId as number), this.languageLevel)
          .subscribe((teachers) => {
            this.filtersApplyEvent.emit(teachers)
          });
      });
  }

  hideFooter(hide: boolean) {
    Array.from(document.body.children[0].children).map((item) =>
      item.getAttribute('id') == 'footer' && hide
        ? item.setAttribute('style', 'display: none')
        : item.setAttribute('style', 'display: block')
    );
  }

  setLanguageItem(language: string, id: number) {
    this.languageId = id;
    this.teacherServ
      .filterTeachers(this.phraze, id, this.languageLevel)
      .subscribe((teachers) => {
        this.filtersApplyEvent.emit(teachers)
      });

    this.languageItem = language;
    this.showLanguageList = false;
    this.hideCatalogue = false;

    this.hideCatalogueEvent.emit(this.hideCatalogue);

    if (!this.showDropDownList) {
      this.hideFooter(this.showDropDownList);
    }
  }

  ngOnInit(): void {
    this.teacherRegistrateService.showOrHideList();
    
    this.sharedService.getAllLanguages().subscribe((language) => {
      this.languageList = language;
    });
    this.searchByName();
    this.resizePage();
  }

  getLanguageList() {
    this.showLanguageList = !this.showLanguageList;
    if (
      window.screen.width <= 377 &&
      this.showLanguageList &&
      !this.showDropDownList
    ) {
      this.hideCatalogue = true;
      this.hideFooter(this.hideCatalogue);
      this.hideCatalogueEvent.emit(this.hideCatalogue);
    } else if (this.showDropDownList) {
      this.hideCatalogue = true;
      this.hideFooter(this.hideCatalogue);
      this.hideCatalogueEvent.emit(this.hideCatalogue);
    } else {
      this.hideCatalogue = false;
      this.hideFooter(this.hideCatalogue);
      this.hideCatalogueEvent.emit(this.hideCatalogue);
    }
  }

  setPriceItem(price: string) {
    let lowerLevelPrice = +price.split('.')[0];
    let topLevelPrice = +price.split('.')[1].slice(9);

    if (this.visibleTeachers.length !== 0) {
      this.visibleTeachers = this.visibleTeachers.filter(
        (teachers) =>
          teachers.minPrice! >= lowerLevelPrice &&
          teachers.minPrice! <= topLevelPrice
      );
      this.filtersApplyEvent.emit(this.visibleTeachers)
    } else if (this.visibleTeachers.length == 0) {
      this.teacherServ.getDataTeachers().subscribe((teachers) => {
        this.visibleTeachers = teachers.filter(
          (teachers) =>
            teachers.minPrice! >= lowerLevelPrice &&
            teachers.minPrice! <= topLevelPrice
        );
        this.filtersApplyEvent.emit(this.visibleTeachers)
      });
    }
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
    this.languageLevel = moreInfo;
    this.teacherServ
      .filterTeachers(this.phraze, (this.languageId as number), moreInfo)
      .subscribe((teachers) => {
        this.filtersApplyEvent.emit(teachers)
      });

    this.moreInfoItem = moreInfo;
    this.showMoreInfoList = false;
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
    this.showDropDownEvent.emit(this.showDropDownList);
  }

  applyFilter() {
    this.showDropDownList = !this.showDropDownList;
    this.hideFooter(this.showDropDownList);
    this.showDropDownEvent.emit(this.showDropDownList);
  }

  resetFilters() {
    this.teacherServ.getDataTeachers().subscribe(
      (teachers) => {
        this.filtersApplyEvent.emit(teachers)
        this.languageItem = 'English';
        this.priceItem = '0.00 USD - 3.00 USD';
        this.countryItem = 'Any country';
        this.availableItem = 'Any time';
        this.specialityItem = 'Specialities';
        this.alsoSpeaksItem = 'Also speaks';
        this.moreInfoItem = 'more';
        this.languageId = '';
        this.phraze = '';
        this.searchForm.setValue('');
      })
  }
}
