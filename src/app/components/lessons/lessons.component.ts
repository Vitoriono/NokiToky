import { Component } from '@angular/core';

@Component({
  selector: 'app-lessons',
  templateUrl: './lessons.component.html',
  styleUrls: ['./lessons.component.scss']
})
export class LessonsComponent {

  selectedLessons: string = 'scheduledLessons';


  changeLessons(lessons: string): void {
    this.selectedLessons = lessons;
  }
}
