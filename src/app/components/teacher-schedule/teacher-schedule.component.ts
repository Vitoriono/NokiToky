import { Component, ElementRef, Renderer2, OnInit } from '@angular/core';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { TeachersService } from 'src/app/services/teachers.service';


@Component({
  selector: 'app-teacher-schedule',
  templateUrl: './teacher-schedule.component.html',
  styleUrls: ['./teacher-schedule.component.scss'],
})
export class TeacherScheduleComponent implements OnInit {

  currentScheduleArray: string [] = [];
  scheduleDates: Number [] = [];
  formattedData: any;
  currentUserId: number | undefined;

  constructor(
    private elRef: ElementRef,
    private renderer: Renderer2,
    private teachersService: TeachersService,
    private currentUserService: CurrentUserService
  ) {}

  cteateDatesArray(){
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
      (scrollContainer.scrollLeft / (scrollWidth - clientWidth + 240)) * 100;

    let scrollIndicator = this.elRef.nativeElement.querySelector('.scroll');
    this.renderer.setStyle(scrollIndicator, 'left', `${scrollProgress}%`);
  }

  changeStatus(event: Event) {
    if (this.currentUserId) {
      const clickedElement = event.target as HTMLElement;
      if (clickedElement.textContent === '  -  ') {
        return;
      } else {
        clickedElement.classList.toggle('select-by-current-user');
      }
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

  ngOnInit(): void {
    this.teachersService.getSchedule().subscribe((data: any) => {
      this.currentScheduleArray = data;
      this.prepareData(this.currentScheduleArray);
    });

    this.currentUserService.getCurrentUser().subscribe((data: any) => {
      this.currentUserId = data.id;
    });
    this.cteateDatesArray()
  }
  
}