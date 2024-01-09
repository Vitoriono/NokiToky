import { Component, ElementRef, Renderer2, OnInit } from '@angular/core';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { TeachersService } from 'src/app/services/teachers.service';
import { LessonDetails } from '../../interfaces/teacher.interfaces';
import { Teacher } from '../../interfaces/teacher.interfaces';

@Component({
  selector: 'app-teacher-schedule',
  templateUrl: './teacher-schedule.component.html',
  styleUrls: ['./teacher-schedule.component.scss'],
})
export class TeacherScheduleComponent implements OnInit {
  currentTeacherID: number | undefined;
  selectedLanguage: string = '';

  // МАССИВ currentScheduleArray ВРЕМЕННО ДЛЯ ДЕМОНСТРАЦИИ РАБОТЫ ПОСЛЕ.
  // ПОЗЖЕ МАССИВ УБРАТЬ И РАСКОМЕНТИРОВАТЬ СТРОКУ 'this.currentScheduleArray = data;' В ngOnInit
  currentScheduleArray = [
    {
      date: '2023-29-12',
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
      date: '2024-03-01',
      timeSlots: [
        { start: '09:00:00.0000000', finish: '10:00:00.0000000' },
        { start: '10:00:00.0000000', finish: '11:00:00.0000000' },
        { start: '11:00:00.0000000', finish: '12:00:00.0000000' },
        { start: '12:00:00.0000000', finish: '13:00:00.0000000' },
        { start: '13:00:00.0000000', finish: '14:00:00.0000000' },
        { start: '14:00:00.0000000', finish: '15:00:00.0000000' },
        { start: '15:00:00.0000000', finish: '16:00:00.0000000' },
        { start: '16:00:00.0000000', finish: '17:00:00.0000000' },
        { start: '17:00:00.0000000', finish: '18:00:00.0000000' },
      ],
    },
    {
      date: '2024-04-01',
      timeSlots: [
        { start: '09:00:00.0000000', finish: '10:00:00.0000000' },
        { start: '10:00:00.0000000', finish: '11:00:00.0000000' },
        { start: '11:00:00.0000000', finish: '12:00:00.0000000' },
        { start: '12:00:00.0000000', finish: '13:00:00.0000000' },
      ],
    },
    {
      date: '2024-13-01',
      timeSlots: [
        { start: '09:00:00.0000000', finish: '10:00:00.0000000' },
        { start: '10:00:00.0000000', finish: '11:00:00.0000000' },
        { start: '11:00:00.0000000', finish: '12:00:00.0000000' },
        { start: '12:00:00.0000000', finish: '13:00:00.0000000' },
      ],
    },
  ];
  
  reservedLessons: LessonDetails [] = []
  schedule: Date [] = [];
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

  constructor(
    private elRef: ElementRef,
    private renderer: Renderer2,
    private teachersService: TeachersService,
    private currentUserService: CurrentUserService
  ) {}

  ngOnInit(): void {
    // this.teachersService.getDataTeachers().subscribe((teacher: any)=> {

    // })
    this.teachersService.getSchedule().subscribe((data: any) => {
      // this.currentScheduleArray = data;
    this.processScheduleDates()
    this.prepareData(this.currentScheduleArray);
    });

    this.currentUserService.getCurrentUser().subscribe((user: any) => {
      this.currentUserId = user.id;
    });

    this.currentTeacher  = this.teachersService.teacherDataArr;
    this.languageId = this.currentTeacher .languages[0].id;
    this.selectedLanguage = this.currentTeacher .languages[0].name;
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

  bookLesson(event: Event, timeSlot: any, selectedDate: any) {
    const formateTime = timeSlot.start.slice(0,11);
    const date = new Date(selectedDate);
    const year = date.getFullYear();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    const formattedDate = `${year}-${month}-${day}`;
    const lessonDetails: LessonDetails = {
      teacherId: this.teachersService.teacherDataArr.id,
      languageId: this.languageId,
      scheduled: `${formattedDate}T${formateTime}Z`,
      duration: 'Hour',
    };
  
    this.reservedLessons.push(lessonDetails)
    if (this.currentUserId) {
      const clickedElement = event.target as HTMLElement;
      if (clickedElement.textContent === '  -  ') {
        return;
      } else {
        clickedElement.classList.toggle('select-by-current-user');
      }
      this.teachersService.setlessonDetails(this.reservedLessons);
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