import { Component, ElementRef, Renderer2, OnInit, EventEmitter, Output, Input} from '@angular/core';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { TeachersService } from 'src/app/services/teachers.service';
import { LessonDetails, ScheduleItem, TimeSlot} from '../../interfaces/teacher.interfaces';
import { Teacher } from '../../interfaces/teacher.interfaces';
import { ActivatedRoute } from '@angular/router';
import { UserSettingsService } from 'src/app/services/user-settings.service';
import { TimezoneData } from 'src/app/interfaces/user-settings.interfaces';


@Component({
  selector: 'app-teacher-schedule',
  templateUrl: './teacher-schedule.component.html',
  styleUrls: ['./teacher-schedule.component.scss'],
})
export class TeacherScheduleComponent implements OnInit {
  @Output() reservedLessonsChanged = new EventEmitter<any[]>();
  @Input() reservedLessons: LessonDetails [] = [];
  currentTeacherID: number | undefined;
  selectedLanguage: string = '';
  currentScheduleArray: ScheduleItem [] = [];
  schedule: Date [] = [];
  userTimezones: TimezoneData[] = [];
  languageId: number = 0;
  formattedData: any;
  currentUserId: number | undefined;
  currentTeacher: Teacher = {
    id: 0,
    slug: '',
    photo: '',
    video: '',
    fullName: '',
    completedLessons: '',
    description: '',
    minPrice: 0,
    teacherRait: '',
    lessonsPrices: [],
    languages: [],
  };

  daysOfWeek: Array<string> = [
    'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.MON',
    'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.TUE',
    'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.WED',
    'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.THU',
    'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.FRI',
    'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.SAT',
    'TEACH_SETTINGS.SCHEDULE_BLOCK.DAYS.SUN'
  ]

  constructor(
    private route: ActivatedRoute,
    private elRef: ElementRef,
    private renderer: Renderer2,
    private teachersService: TeachersService,
    private currentUserService: CurrentUserService,
    private userSettingsService: UserSettingsService,
  ) {}


  loadUserTimezones() {
    this.userSettingsService.getUserTimezones().subscribe(
      (timezonesData) => {
        this.userTimezones = timezonesData;
      },
      (error) => {
        console.error('Failed to load user languages:', error);
      }
    );
  }

  ngOnInit(): void {
    this.loadUserTimezones();
    this.route.paramMap.subscribe(params => {
      const teacherData = params.get('teacher');
      if (teacherData) {
        this.currentTeacher = JSON.parse(teacherData) as Teacher;
      }
    });
    this.teachersService.getDataTeachers().subscribe((teacher: any)=> {

    })
    this.teachersService.getSchedule(this.currentTeacher.id).subscribe((data: any) => {
      this.currentScheduleArray = data;

    this.processScheduleDates()
    this.prepareData(this.currentScheduleArray);
    });

    
    this.currentUserService.getCurrentUserSettings().subscribe((user: any) => {
      this.currentUserId = user.id;
    });
    
    const languagesTaught = this.currentTeacher.languages.filter(lang =>lang.usage == 'Teaches' ) 
    if (languagesTaught.length !== 0){
    this.languageId = languagesTaught[0].id;
    this.selectedLanguage = languagesTaught[0].name;
  }
  }

  processScheduleDates() {
    const today = new Date();
    this.currentScheduleArray = this.currentScheduleArray.filter(obj => {
      const dateParts = obj.date.split('-');
      const objDate = new Date(`${dateParts[0]}-${dateParts[2]}-${dateParts[1]}`);
      return objDate >= today;
    });
  
    const schedule  = [];
    for (let i = 0; i <= 6; i++) {
      const nextDay = new Date();
      nextDay.setDate(today.getDate() + i);
      schedule .push(nextDay);
      this.schedule .push(nextDay)
    }
  
    schedule .forEach(date => {
      const dateStr = this.getFormattedDateString(date);

      if (!this.currentScheduleArray.find(obj => obj.date === dateStr) ) {
        this.currentScheduleArray.push({
          date: dateStr,
          timeSlots: []
        });
      }
    });
  
    this.currentScheduleArray.sort((a, b) => {
      const dateA = new Date(`${a.date.split('-')[0]}-${a.date.split('-')[2]}-${a.date.split('-')[1]}`);
      const dateB = new Date(`${b.date.split('-')[0]}-${b.date.split('-')[2]}-${b.date.split('-')[1]}`);
      return dateA.getTime() - dateB.getTime();
    });
    return this.currentScheduleArray;
  }
  
  getFormattedDateString(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${day}-${month}`;
  }

  onScroll(event: Event) {
    let scrollContainer = event.target as HTMLElement;
    let scrollWidth = scrollContainer.scrollWidth;
    let clientWidth = scrollContainer.clientWidth;
    let scrollProgress =
      (scrollContainer.scrollLeft / (scrollWidth - clientWidth + 670)) * 100;

    let scrollIndicator = this.elRef.nativeElement.querySelector('.scroll');
    this.renderer.setStyle(scrollIndicator, 'left', `${scrollProgress}%`);
  }

  bookLesson(event: Event, timeSlot: TimeSlot, selectedDate: Date) {
    const lessonStart = timeSlot.start.slice(0,11);
    const date = new Date(selectedDate).toISOString().slice(0, 10);
    const lessonDetails: LessonDetails = {
      teacherId: this.currentTeacher.id,
      languageId: this.languageId,
      scheduled: `${date}T${lessonStart}Z`,
      duration: 'Hour',
    };
    this.reservedLessons = this.reservedLessons || [];
    this.reservedLessons.push(lessonDetails)
    if (this.currentUserId) {
      const clickedElement = event.target as HTMLElement;
      if (clickedElement.textContent === '  -  ') {
        return;
      } else {
        clickedElement.classList.toggle('select-by-current-user');
      }
      this.reservedLessonsChanged.emit([...this.reservedLessons]);;
    }
  }

  prepareData(currentScheduleArray: any[]) {
    while (currentScheduleArray.length > 7){
      currentScheduleArray.pop()
    }
    const minLength = 5;
    const maxLength = Math.max(
      ...currentScheduleArray.map((item) => item.timeSlots.length)
    );

    const formattedData = [];
    for (let i = 0; i < maxLength - 1; i++) {
      const row = currentScheduleArray.map((schedule) => {
        return schedule.timeSlots[i] || { start: '', finish: '' };
      });

      while (row.length < 7) {
        row.push({ start: '', finish: '' });
      }
      formattedData.push(row);
    }

    while (formattedData.length < minLength) {
      const emptyRow = Array.from({ length: 7 }, () => ({
        start: '',
        finish: '',
      }));
      formattedData.push(emptyRow);
    }
    this.formattedData = formattedData;
  }

  selectLanguage(teach: any) {
    this.languageId = teach.id;
    this.selectedLanguage = teach.name;
  }
}