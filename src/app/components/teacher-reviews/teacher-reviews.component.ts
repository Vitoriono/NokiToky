import { Component, OnInit } from '@angular/core';
import { TeacherReviewsService } from './teacher-reviews.service';
import { TeacherReviewsInfo, StarReviewInfo } from './teacher-reviews-interface'

@Component({
  selector: 'app-teacher-reviews',
  templateUrl: './teacher-reviews.component.html',
  styleUrls: ['./teacher-reviews.component.scss']
})
export class TeacherReviewsComponent implements OnInit {
  constructor(private reviewsServ: TeacherReviewsService ){}


  currentRaiting: number = 0;
  teacherReviewArr: TeacherReviewsInfo [] = this.reviewsServ.teacherReviewArr;
  currentReviews: number = this.teacherReviewArr.length;
  starReviewArr: StarReviewInfo [] = this.reviewsServ.starReviewArr

  countReviews(){
    let sum: number = 0;
    this.teacherReviewArr.forEach(elem =>{
       sum += elem.raiting;
    })
    this.currentRaiting = Math.round(sum / this.teacherReviewArr.length * 10) / 10;


    this.teacherReviewArr.forEach(elem =>{
      for(let item of this.starReviewArr){
        if(elem.raiting === item.id){
          item.currentReview += 1;
        }
      }
    }
    )
  }

  ngOnInit(): void {
    this.countReviews()
  }

}
