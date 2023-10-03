import { Injectable } from '@angular/core';
import { TeacherReviewsInfo, StarReviewInfo } from './teacher-reviews-interface'

@Injectable({
  providedIn: 'root'
})
export class TeacherReviewsService {
rating: number = 0;
  constructor() { }
  teacherReviewArr: TeacherReviewsInfo [] = [ {
    imageUrl: '../../../assets/images/person-1.png',
    name: 'Angela Camindo',
    raiting: 5,
    date: '8 Мая, 2023',
    textInfo: 'Мне очень понравился этот преподаватель. Очень хорошо знает материал.'
  },
  {
    imageUrl: '../../../assets/images/person-2.png',
    name: 'Roberto Rock',
    raiting: 5,
    date: '14 Июня, 2023',
    textInfo: 'С удовольствием прогулялись с другом по залам музея. В последнюю среду месяца вход бесплатный. Расположение удобное - пешком от Кропоткинской. К тому же попали на новогодний концерт юных учащихся Гнесинки - в залах музея чудесная акустика, классическая музыка звучала как нельзя кстати, детишки такие талантливые! Получили полное удовольствие - и зрелища, и музыка! Уже видела скульптуры Церетели в музее современного искусства на Петровке, но тут конечно поражает масштаб разнообразия исполнения - и скульптура, и живопись, и эмаль. На третьем этаже была выставка графики, живописи и фотографии. Выставки меняются.'
  },
  {
    imageUrl: '../../../assets/images/person-3.png',
    name: 'Adriano',
    raiting: 4,
    date: '22 Сентября, 2023',
    textInfo: '',
  },
  {
    imageUrl: '',
    name: 'Test',
    raiting: 1,
    date: '',
    textInfo: '',
  },
]

starReviewArr: StarReviewInfo [] = [
  {name: '5 звезд', 
  currentReview: 0, 
  id: 5},
  {name: '4 звезды', 
  currentReview: 0, 
  id: 4},
  {name: '3 звезды', 
  currentReview: 0, 
  id: 3},
  {name: '2 звезды', 
  currentReview: 0, 
  id: 2},
  {name: '1 звезда', 
  currentReview: 0, 
  id: 1},
]
}
