import { Injectable } from '@angular/core';
import {   
  LanguageLevels,
  TeacherApiResponse, 
  TeacherDataMain
} from '../interfaces/teacher.interfaces';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators'; 
import { Observable, of } from 'rxjs';
import { apiUrlTeacher  } from 'src/environments/environment';




@Injectable({
  providedIn: 'root'
})
export class TeachersService {
  apiUrlTeacher: string = apiUrlTeacher;
  constructor(private http: HttpClient) { }

  /* Когда будут данные с сервера - teacherDataArr УДАЛИТЬ. 
  В Методе getTeacherDataArr добавить URL и раскоментировать.
  Остальное удалить. Убрать 'of' из импорта*/


  languageLevelsStyles: { [key: string]: string } = {
    [LanguageLevels.A1]: 'level-a1',
    [LanguageLevels.A2]: 'level-a2',
    [LanguageLevels.B1]: 'level-b1',
    [LanguageLevels.B2]: 'level-b2',
    [LanguageLevels.C1]: 'level-c1',
    [LanguageLevels.C2]: 'level-c2',
    [LanguageLevels.Native]: 'level-native',
  };

  teacherDataArr: TeacherDataMain = {
    id: 0,
    slug: '',
    photo: '../../../assets/images/teacher-2.png',
    videoUrl: '../../../assets/images/teacher-2.png',
    name: 'Marina',
    teaches: [
      {
        id: 0,
        slug: '',
        icon: '',
        price: 0,
        name: 'Английский',
        level: LanguageLevels.Native,
        cssClassNames: '',
      },
      {
        id: 0,
        slug: '',
        icon: '',
        price: 0,
        name: 'Польский',
        level: LanguageLevels.B2,
        cssClassNames: '',
      },
    ],
    talks: [
      {
        id: 0,
        slug: '',
        icon: '',
        price: 0,
        name: 'Польский',
        level: LanguageLevels.C2,
        cssClassNames: '',
      },
      {
        id: 0,
        slug: '',
        icon: '',
        price: 0,
        name: 'Украинсикй',
        level: LanguageLevels.B2,
        cssClassNames: '',
      },
    ],
    curentLessons: '300',
    description:
      'Lorem ipsum dolor sit amet consectetur. Auctor sed lacus mauris neceget. Ac mi pharetra sit malesuada magnis rhoncus nec. Justoscelerisque lobortis mattis tempus montes sagittis. Eu sed mauriscum risus rhoncus. Tortor lectus vitae massa viverra. Dignisscelerisque nec sed malesuada. Convallis laoreet ullamcorperpellentesque nisi ut. Dui quam ultricies mauris non sit lectus.Viverra libero vestibulum id egestas blandit lobortis ultrices. Ametsed aliquam arcu faucibus.',
      minPrice: 8,
    teacherRait: '4.8',
    lessonsPrices: [
      { lessonName: 'Пробный урок', price: 10 },
      { lessonName: 'Занятия в группе', price: 15 },
      { lessonName: 'Индивидуальные занятия  ', price: 25 },
      { lessonName: 'Годовой абонемент', price: 130 },
    ],
    languages: [],
  };

  getTeacherDataArr(): Observable<TeacherDataMain> {
    // return this.http.get<TeacherData>('URL');
    return of(this.teacherDataArr);
  }
  
  getDataTeachers(): Observable<TeacherDataMain[]> {
    return this.http.get<TeacherApiResponse>(this.apiUrlTeacher).pipe(
      map(response => {
        return response.items.map(teacher => {
          const minPrice = Math.min(...teacher.languages.map(lang => lang.price));
          return { ...teacher, minPrice }
        });
      })
    );
  }

}
