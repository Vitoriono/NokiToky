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
  StudentReviewArr: StudentReview[] = [];
  currentReviews: number = 0;
  starReviewArr: StarReviewInfo [] = this.reviewsServ.starReviewArr

  countReviews(){
    let sum: number = 0;
    this.StudentReviewArr.forEach(elem =>{
       sum += elem.raiting;
    })
    this.currentRaiting = Math.round(sum / this.StudentReviewArr.length * 10) / 10;


    this.StudentReviewArr.forEach(elem =>{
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
    this.reviewsServ.getStudentReviewArr().subscribe((data: StudentReview[]) => {
      this.StudentReviewArr = data;
      this.currentReviews = this.StudentReviewArr.length;

    })
    this.countReviews();
}
}
