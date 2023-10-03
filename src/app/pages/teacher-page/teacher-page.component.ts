import { Component, OnInit } from '@angular/core';
import { TeacherPageService } from './teacher-page-service/teacher-page.service';
import { TeacherData } from './teacher-interface/teacher-page-interface'


@Component({
  selector: 'app-teacher-page',
  templateUrl: './teacher-page.component.html',
  styleUrls: ['./teacher-page.component.scss'],
})
export class TeacherPageComponent implements OnInit {
  constructor(private teacherPageServ: TeacherPageService ){}
  teacherDataArr: TeacherData [] = this.teacherPageServ.teacherDataArr;
  classContainer: any [] = this.teacherPageServ.classContainer;

  addClassLevel(){
    this.teacherDataArr[0].teaches.forEach(elem =>{
      this.classContainer.forEach(item =>{
        if(elem.level === item.level){
          elem.className = item.className;  
        }
      })
    })
    this.teacherDataArr[0].talking.forEach(elem =>{
      this.classContainer.forEach(item =>{
        if(elem.level === item.level){
          elem.className = item.className;  
        }
      })
    })
  }

  ngOnInit(): void {
    this.addClassLevel()
  }
}
