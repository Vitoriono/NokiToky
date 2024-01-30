import { Component, OnInit } from '@angular/core';
import { TeacherReviewsService } from './teacher-reviews.service';
import { StudentReview, StarReviewInfo } from '../../interfaces/teacher-reviews-interface'
import { Teacher } from 'src/app/interfaces/teacher.interfaces';
import { ActivatedRoute } from '@angular/router';
import { catchError } from 'rxjs/operators';
import { EMPTY } from 'rxjs';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';

@Component({
  selector: 'app-teacher-reviews',
  templateUrl: './teacher-reviews.component.html',
  styleUrls: ['./teacher-reviews.component.scss']
})
export class TeacherReviewsComponent implements OnInit {
  constructor(
    private reviewsServ: TeacherReviewsService,
    private route: ActivatedRoute,
    private alertService: AlertService, 
    ){}

  alertTypes = AlertType;
  starsQuantity: StarReviewInfo = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0};
  coloredStars: number [] = [1, 2, 3, 4, 5]
  currentRaiting: number = 0;
  studentReviewArr: StudentReview[] = [];
  starReviewArr: any [] = [];
  allStarSum: number = 0;
  currentTeacher: Teacher = {
    id: 0,
    slug: '',
    photo: '',
    video: '',
    fullName: '',
    completedLessons: '',
    description: '',
    minPrice: 0,
    teacherRait: '',
    lessonsPrices: [],
    languages: [],
  };

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const teacherData = params.get('teacher');
      if (teacherData) {
        this.currentTeacher = JSON.parse(teacherData) as Teacher;
      }
    });
    this.reviewsServ.getRewievs(this.currentTeacher.id).pipe(
      catchError(error => {
        console.error('Error fetching user settings:', error);
        this.alertService.setAlert({
          type: this.alertTypes.danger,
          text: error.message,
        });
        return EMPTY; 
      })
    ).subscribe((data: any) => {
      this.studentReviewArr = data.reviews
      this.currentRaiting = data.rate
    })

    this.initializeStarsQuantity ();
  }

  initializeStarsQuantity (){
    this.studentReviewArr.forEach((elem: any) =>{
        this.starReviewArr.push(elem.grade)   
    } )
    for (let elem of this.starReviewArr){
      this.allStarSum ++
      if (this.starsQuantity[elem]) {
        this.starsQuantity[elem]++;
      } else {
        this.starsQuantity[elem] = 1;
      }
    } 
  }
}
