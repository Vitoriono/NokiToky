import { Component, OnInit } from '@angular/core';
import { LessonItem } from 'src/app/interfaces/lessons.interfaces';
import { LessonsService } from 'src/app/services/lessons.service';

@Component({
  selector: 'app-scheduled-lessons',
  templateUrl: './scheduled-lessons.component.html',
  styleUrls: ['./scheduled-lessons.component.scss']
})
export class ScheduledLessonsComponent {

  lessonItems: LessonItem[] = [];
  showModal: boolean[] = [];
  showShadowBg: boolean = false;
  selectedIndex: number = -1;

  constructor(private lessonService: LessonsService) {}

  ngOnInit(): void {
    this.lessonService.getLessonsItem().subscribe((items) => {
      this.lessonItems = items;
      this.showModal = Array(items.length).fill(false);
    });
  }

  openModalLessonActions(index: number) {
    if (window.innerWidth < 480) {
      this.selectedIndex = this.selectedIndex === index ? -1 : index;
      this.showShadowBg = this.selectedIndex !== -1;
      this.showModal[index] = this.selectedIndex !== -1;
    } else {
      if (this.selectedIndex === -1) {
        this.selectedIndex = index;
        this.showShadowBg = true;
        this.showModal[index] = true;
      } else if (this.selectedIndex === index) {
        this.selectedIndex = -1;
        this.showShadowBg = false;
        this.showModal[index] = false;
      }
    }
  }
  
  closeActionsModal(event: MouseEvent) {
    if (this.selectedIndex !== -1) {
      const modalElement = document.getElementById('modal' + this.selectedIndex);
      if (modalElement && !modalElement.contains(event.target as Node)) {
        this.selectedIndex = -1;
        this.showShadowBg = false;
        this.showModal.forEach((_, i) => (this.showModal[i] = false));
      }
    }
  }

}
