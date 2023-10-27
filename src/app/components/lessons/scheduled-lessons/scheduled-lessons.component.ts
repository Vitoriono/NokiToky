import { Component } from '@angular/core';
import { lessonItem } from '../lessonItem.model';

@Component({
  selector: 'app-scheduled-lessons',
  templateUrl: './scheduled-lessons.component.html',
  styleUrls: ['./scheduled-lessons.component.scss']
})
export class ScheduledLessonsComponent {

  constructor() {}

  lessonItems: lessonItem[] = [
    new lessonItem('Angela Camindo', '04.05.23', '05:00 pm', '../../../../assets/images/account-lesson-item-teacher-photo.png', '../../../../assets/images/account-lesson-item-flag.svg'),
    new lessonItem('Angela Camindo', '04.05.23', '05:00 pm', '../../../../assets/images/account-lesson-item-teacher-photo.png', '../../../../assets/images/account-lesson-item-flag.svg'),
    new lessonItem('Angela Camindo', '04.05.23', '05:00 pm', '../../../../assets/images/account-lesson-item-teacher-photo.png', '../../../../assets/images/account-lesson-item-flag.svg'),
    new lessonItem('Angela Camindo', '04.05.23', '05:00 pm', '../../../../assets/images/account-lesson-item-teacher-photo.png', '../../../../assets/images/account-lesson-item-flag.svg')
  ];

  showModal: boolean[] = Array(this.lessonItems.length).fill(false);
  showShadowBg: boolean = false;
  selectedIndex: number = -1;

  toggleModal(index: number) {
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

  onOutsideClick(event: MouseEvent) {
    if (this.selectedIndex !== -1) {
      const modalElement = document.getElementById('modal' + this.selectedIndex);
      if (modalElement && !modalElement.contains(event.target as Node)) {
        this.selectedIndex = -1;
        this.showShadowBg = false;
        this.showModal.forEach((_, i) => (this.showModal[i] = false));
      }
    }
  }

  ngOnInit(): void {

  }

}
