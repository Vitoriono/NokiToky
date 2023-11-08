import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LessonItem } from 'src/app/interfaces/lessons.interfaces';

@Injectable({
  providedIn: 'root'
})
export class LessonsService {

  getLessonsItem(): Observable<LessonItem[]> {
    return of([
      {
        name: 'Angela Camindo',
        date: new Date("2023-01-01"), 
        time: '05:00 pm', 
        photo: '../../../../assets/images/account-lesson-item-teacher-photo.png',
        flagIcon:  '../../../../assets/images/account-lesson-item-flag.svg'
      },
      {
        name: 'Anna Camindo',
        date: new Date("2023-01-01"), 
        time: '05:00 pm', 
        photo: '../../../../assets/images/account-lesson-item-teacher-photo.png',
        flagIcon:  '../../../../assets/images/account-lesson-item-flag.svg'
      },
      {
        name: 'Kate Camindo',
        date: new Date("2023-01-01"), 
        time: '05:00 pm', 
        photo: '../../../../assets/images/account-lesson-item-teacher-photo.png',
        flagIcon:  '../../../../assets/images/account-lesson-item-flag.svg'
      },
      {
        name: 'Andrea Camindo',
        date: new Date("2023-01-01"), 
        time: '05:00 pm', 
        photo: '../../../../assets/images/account-lesson-item-teacher-photo.png',
        flagIcon:  '../../../../assets/images/account-lesson-item-flag.svg'
      }
  ]);
  
  }
}
