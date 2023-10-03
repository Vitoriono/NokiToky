import { Injectable } from '@angular/core';
import { TeacherData } from '../teacher-interface/teacher-page-interface'

@Injectable({
  providedIn: 'root'
})
export class TeacherPageService {
  constructor() { }

  classContainer: any [] = [
    {level: 'B2', className: 'level-b-2'},
    {level: 'C2', className: 'level-c-2'},
    {level: 'Native', className: 'level-native'},
  ]

  teacherDataArr: TeacherData = {
    imageUrl: '../../../assets/images/teacher-2.png', 
    videoUrl: '../../../assets/images/teacher-2.png', 
    name: 'Marina',
    teaches: [{ name: 'Английский', level: 'Native', className: ''},{ name: 'Польский', level: 'B2' , className: ''},],
    talking: [{ name: 'Польский', level: 'C2', className: '' }, { name: 'Украинсикй', level: 'B2' , className: ''}],
    curentLessons: '300',
    description: 'Lorem ipsum dolor sit amet consectetur. Auctor sed lacus mauris neceget. Ac mi pharetra sit malesuada magnis rhoncus nec. Justoscelerisque lobortis mattis tempus montes sagittis. Eu sed mauriscum risus rhoncus. Tortor lectus vitae massa viverra. Dignisscelerisque nec sed malesuada. Convallis laoreet ullamcorperpellentesque nisi ut. Dui quam ultricies mauris non sit lectus.Viverra libero vestibulum id egestas blandit lobortis ultrices. Ametsed aliquam arcu faucibus.',
    startPrice: '8.00 USD',
    teacherRait: '4.8',
    lessonsPrices: [{lessonName: 'Пробный урок', price: '10'},{lessonName: 'Занятия в группе', price: '15'},{lessonName: 'Индивидуальные занятия  ', price: '25'},{lessonName: 'Годовой абонемент', price: '130'},]
  };

}

