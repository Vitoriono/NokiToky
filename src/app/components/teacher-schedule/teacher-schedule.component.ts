import { Component, ElementRef, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-teacher-schedule',
  templateUrl: './teacher-schedule.component.html',
  styleUrls: ['./teacher-schedule.component.scss']
})
export class TeacherScheduleComponent {
  constructor(private elRef: ElementRef, private renderer: Renderer2) {}

  onScroll(event: Event) {
    let scrollContainer = event.target as HTMLElement;
    let scrollWidth = scrollContainer.scrollWidth;
    let clientWidth = scrollContainer.clientWidth;
    let scrollProgress = (scrollContainer.scrollLeft / (scrollWidth - clientWidth + 240)) * 100;

    let scrollIndicator = this.elRef.nativeElement.querySelector('.scroll');
    this.renderer.setStyle(scrollIndicator, 'left', `${scrollProgress}%`);
  }
}