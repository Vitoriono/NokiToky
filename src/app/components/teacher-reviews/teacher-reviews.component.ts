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
  starReviewArr: any = [];
  allStarSum: number = 0;

  getCountReviews(){
    for (let elem of this.starReviewArr){
      this.allStarSum += elem
    }
    let sum: number = 0;
    this.StudentReviewArr.forEach(elem =>{
       sum += elem.raiting;
    })
    this.currentRaiting = Math.round(sum / this.allStarSum * 10) / 10;
  }


  formatDate() {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    this.StudentReviewArr.forEach(elem => {
      elem.date = new Date(elem.date).toLocaleDateString('ru-RU', <Intl.DateTimeFormatOptions>options).replace(' г.', '');
    });
  }


  ngOnInit(): void {
    this.reviewsServ.getStudentReviewArr().subscribe((data: StudentReview[]) => {
      this.StudentReviewArr = data;
    })

    this.reviewsServ.getStarReviewArr().subscribe((data: StarReviewInfo)=> {
      this.starReviewArr = data;
    })
    this.getCountReviews();
    this.formatDate();
}
}
