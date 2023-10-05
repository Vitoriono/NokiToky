import { Component, OnInit } from '@angular/core';
import { TeacherReviewsService } from './teacher-reviews.service';
import { StudentReview, StarReviewInfo } from '../../interfaces/teacher-interfaces/teacher-reviews-interface'

@Component({
  selector: 'app-teacher-reviews',
  templateUrl: './teacher-reviews.component.html',
  styleUrls: ['./teacher-reviews.component.scss']
})
export class TeacherReviewsComponent implements OnInit {
  constructor(private reviewsServ: TeacherReviewsService ){}

  stars: number[] = [1, 2, 3, 4, 5];
  currentRaiting: number = 0;
  teacherReviewArr: StudentReview [] = this.reviewsServ.teacherReviewArr;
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
          item.currentNumberStars += 1;
        }
      }
    }
    )
  }


  getStarWidth(index: number): number {
    if (index < Math.floor(this.currentRaiting)) {
      return 100;
    } else if (index === Math.floor(this.currentRaiting)) {
      return (this.currentRaiting - Math.floor(this.currentRaiting)) * 100;
    } else {
      return 0;
    }
  }

  ngOnInit(): void {
    this.countReviews()
  }

}
