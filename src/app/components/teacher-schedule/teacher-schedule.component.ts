import { Component, ElementRef, Renderer2, OnInit } from '@angular/core';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { TeachersService } from 'src/app/services/teachers.service';
import { LessonDetails } from '../../interfaces/teacher.interfaces';
import { Teacher } from '../../interfaces/teacher.interfaces';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-teacher-schedule',
  templateUrl: './teacher-schedule.component.html',
  styleUrls: ['./teacher-schedule.component.scss'],
})
export class TeacherScheduleComponent implements OnInit {
  currentTeacherID: number | undefined;
  selectedLanguage: string = '';
  currentScheduleArray = [
    {
      date: '2023-21-12',
      timeSlots: [
        { start: '09:00:00.0000000', finish: '10:00:00.0000000' },
        { start: '10:00:00.0000000', finish: '11:00:00.0000000' },
        { start: '11:00:00.0000000', finish: '12:00:00.0000000' },
        { start: '12:00:00.0000000', finish: '13:00:00.0000000' },
        { start: '13:00:00.0000000', finish: '14:00:00.0000000' },
        { start: '15:00:00.0000000', finish: '16:00:00.0000000' },
        { start: '16:00:00.0000000', finish: '17:00:00.0000000' },
        { start: '17:00:00.0000000', finish: '18:00:00.0000000' },
      ],
    },
    {
      date: '2023-22-12',
      timeSlots: [

      ],
    },
    {
      date: '2023-23-12',
      timeSlots: [
        { start: '09:00:00.0000000', finish: '10:00:00.0000000' },
        { start: '10:00:00.0000000', finish: '11:00:00.0000000' },
        { start: '11:00:00.0000000', finish: '12:00:00.0000000' },
        { start: '12:00:00.0000000', finish: '13:00:00.0000000' },
        { start: '13:00:00.0000000', finish: '14:00:00.0000000' },

      ],
    },
    {
      date: '2023-24-12',
      timeSlots: [
        { start: '09:00:00.0000000', finish: '10:00:00.0000000' },
        { start: '10:00:00.0000000', finish: '11:00:00.0000000' },
        { start: '11:00:00.0000000', finish: '12:00:00.0000000' },
        { start: '12:00:00.0000000', finish: '13:00:00.0000000' },
      ],
    },
  ];
  scheduleDates: Number[] = [];
  languageId: number = 0;
  formattedData: any;
  currentUserId: number | undefined;
  teacherDataArr: Teacher = {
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

  constructor(
    private elRef: ElementRef,
    private renderer: Renderer2,
    private teachersService: TeachersService,
    private currentUserService: CurrentUserService
  ) {}

  cteateDatesArray() {
    const today: Date = new Date();
    this.scheduleDates.push(new Date(today).getDate());
    for (let i = 1; i <= 6; i++) {
      const nextDay = new Date();
      nextDay.setDate(today.getDate() + i);
      this.scheduleDates.push(nextDay.getDate());
    }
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

  bookLesson(event: Event, timeSlot: any) {
    console.log(timeSlot);
    const lessonDetails: LessonDetails = {
      teacherId: this.teachersService.teacherDataArr.id,
      languageId: 3,
      scheduled: '2023-12-18T17:12:55.873Z',
      duration: 'Hour',
    };
    if (this.currentUserId) {
      const clickedElement = event.target as HTMLElement;
      if (clickedElement.textContent === '  -  ') {
        return;
      } else {
        clickedElement.classList.toggle('select-by-current-user');
      }
      this.teachersService.bookLesson(lessonDetails).subscribe((data) => {});
    }
  }

  prepareData(currentScheduleArray: any[]) {
    const minLength = 5;
    const maxLength = Math.max(
      ...currentScheduleArray.map((item) => item.timeSlots.length)
    );

    const formattedData = [];
    for (let i = 0; i < maxLength; i++) {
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

  ngOnInit(): void {
    this.teachersService.getSchedule().subscribe((data: any) => {
      // this.currentScheduleArray = data;
      console.log(this.currentScheduleArray);

      this.prepareData(this.currentScheduleArray);
    });

    this.currentUserService.getCurrentUser().subscribe((user: any) => {
      this.currentUserId = user.id;
    });
    this.cteateDatesArray();
    this.teacherDataArr = this.teachersService.teacherDataArr;
    this.languageId = this.teacherDataArr.languages[0].id;
    this.selectedLanguage = this.teacherDataArr.languages[0].name;
    console.log(this.teachersService.teacherDataArr);
  }
}
