import { Component, ElementRef, Renderer2, OnInit } from '@angular/core';
import { TeachersService } from 'src/app/services/teachers.service';

@Component({
  selector: 'app-teacher-schedule',
  templateUrl: './teacher-schedule.component.html',
  styleUrls: ['./teacher-schedule.component.scss']
})
export class TeacherScheduleComponent implements OnInit {
[x: string]: any;
  currentScheduleArray: any[] = [];
  formattedData: any;
  
  constructor(private elRef: ElementRef, 
    private renderer: Renderer2,
    private teachersService: TeachersService) {}

  onScroll(event: Event) {
    let scrollContainer = event.target as HTMLElement;
    let scrollWidth = scrollContainer.scrollWidth;
    let clientWidth = scrollContainer.clientWidth;
    let scrollProgress = (scrollContainer.scrollLeft / (scrollWidth - clientWidth + 240)) * 100;

    let scrollIndicator = this.elRef.nativeElement.querySelector('.scroll');
    this.renderer.setStyle(scrollIndicator, 'left', `${scrollProgress}%`);
  }

  getTimeSlotInfo(timeSlot: any){

  }


  prepareData(currentScheduleArray: any[]) {
    const minLength = 5; 
    const maxLength = Math.max(...currentScheduleArray.map(item => item.timeSlots.length));
  
    const formattedData = [];
    for (let i = 0; i < maxLength; i++) {
      const row = currentScheduleArray.map(schedule => {
        return schedule.timeSlots[i] || { start: '', finish: '' };
      });
      while (row.length < 7) {
        row.push({ start: '', finish: '' });
      }
      formattedData.push(row);
    }
  
    while (formattedData.length < minLength) {
      const emptyRow = Array.from({ length: 7 }, () => ({ start: '', finish: '' }));
      formattedData.push(emptyRow);
    }
    this.formattedData = formattedData;
  }

  ngOnInit(): void {
    this.teachersService.getSchedule().subscribe((data: any) => {
      this.currentScheduleArray = data;
      this.prepareData(this.currentScheduleArray)
    })
  }
}