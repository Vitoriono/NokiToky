import { Injectable } from '@angular/core';
import { StudentReview, StarReviewInfo } from '../../interfaces/teacher-interfaces/teacher-reviews-interface';
import { Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TeacherReviewsService {
rating: number = 0;
  constructor(private http: HttpClient) { }


  /* Когда будут данные с сервера - массивы StudentReviewArr и starReviewArr УДАЛИТЬ. 
  В Методе getStudentReviewArr и getstarReviewArr добавить URL и раскоментировать.
  Остальное удалить. Убрать 'of' из импорта*/
  StudentReviewArr: StudentReview [] = [ {
    imageUrl: '../../../assets/images/person-1.png',
    name: 'Angela Camindo',
    raiting: 5,
    date: '8 Мая, 2023',
    commentText: 'Мне очень понравился этот преподаватель. Очень хорошо знает материал.'
  },
  {
    imageUrl: '../../../assets/images/person-2.png',
    name: 'Roberto Rock',
    raiting: 5,
    date: '14 Июня, 2023',
    commentText: 'С удовольствием прогулялись с другом по залам музея. В последнюю среду месяца вход бесплатный. Расположение удобное - пешком от Кропоткинской. К тому же попали на новогодний концерт юных учащихся Гнесинки - в залах музея чудесная акустика, классическая музыка звучала как нельзя кстати, детишки такие талантливые! Получили полное удовольствие - и зрелища, и музыка! Уже видела скульптуры Церетели в музее современного искусства на Петровке, но тут конечно поражает масштаб разнообразия исполнения - и скульптура, и живопись, и эмаль. На третьем этаже была выставка графики, живописи и фотографии. Выставки меняются.'
  },
  {
    imageUrl: '../../../assets/images/person-3.png',
    name: 'Adriano',
    raiting: 4,
    date: '22 Сентября, 2023',
    commentText: '',
  },
  {
    imageUrl: '',
    name: 'Test',
    raiting: 1,
    date: '',
    commentText: '',
  },
]

starReviewArr: StarReviewInfo = [2, 1, 0, 0, 1];


getStudentReviewArr(): Observable <StudentReview[]>{
  // return this.http.get<StudentReview[]>('URL');
  return of(this.StudentReviewArr);
}

getstarReviewArr(): Observable <StarReviewInfo>{
  // return this.http.get<StarReviewInfo>('URL')
  return of(this.starReviewArr);
}
}
