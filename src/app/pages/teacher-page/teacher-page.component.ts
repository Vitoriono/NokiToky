import { Component, OnInit } from '@angular/core';
import { TeacherPageService } from './teacher-page-service/teacher-page.service';
import { TeacherData, LanguageInfo } from '../../interfaces/teacher-interfaces/teacher-page-interface';

@Component({
  selector: 'app-teacher-page',
  templateUrl: './teacher-page.component.html',
  styleUrls: ['./teacher-page.component.scss'],
})
export class TeacherPageComponent implements OnInit {
  constructor(private teacherPageServ: TeacherPageService ){}
  teacherDataArr: TeacherData = {
    imageUrl: '',
    videoUrl: '',
    name: '',
    teaches: [],
    talks: [],
    curentLessons: '',
    description: '',
    startPrice: 0,
    teacherRait: '',
    lessonsPrices: []
  }; 
  cssLevelsContainer: any [] = this.teacherPageServ. cssLevelsContainer;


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
    this.teacherPageServ.getTeacherDataArr().subscribe((data: TeacherData)=>{
      console.log(data)
      this.teacherDataArr = data
    })

    this.addCSSClassLevel()
  }
}
