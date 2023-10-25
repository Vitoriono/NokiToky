import { Component, OnInit } from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import { TeacherData, LanguageInfo } from '../../interfaces/teacher-interfaces/teacher.interfaces';

@Component({
  selector: 'app-teacher-page',
  templateUrl: './teacher-page.component.html',
  styleUrls: ['./teacher-page.component.scss'],
})
export class TeacherPageComponent implements OnInit {
  constructor(private teacherServ: TeachersService ){}
  teacherDataArr: TeacherData = {
    id: 0,
    slug: '',
    imageUrl: '',
    videoUrl: '',
    name: '',
    teaches: [],
    talks: [],
    curentLessons: '',
    description: '',
    minPrice: 0,
    teacherRait: '',
    lessonsPrices: []
  }; 
  cssLevelsContainer: any [] = this.teacherServ. cssLevelsContainer;


  addCSSClassLevel(){
    this.teacherDataArr.teaches.forEach(elem =>{
      this.cssLevelsContainer.forEach(item =>{
        if(elem.level === item.level){
          elem.cssClassNames = item.cssClassNames;  
        }
      })
    })
    this.teacherDataArr.talks.forEach(elem =>{
      this.cssLevelsContainer.forEach(item =>{
        if(elem.level === item.level){
          elem.cssClassNames = item.cssClassNames;  
        }
      })
    })
  }

  ngOnInit(): void {
    this.teacherServ.getTeacherDataArr().subscribe((data: TeacherData)=>{
      this.teacherDataArr = data
    })

    this.addCSSClassLevel()
  }
}
