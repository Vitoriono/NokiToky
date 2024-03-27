import { Component, OnInit, ViewChild} from '@angular/core';
import { TeachersService } from '../../services/teachers.service';
import { Teacher, LessonDetails } from '../../interfaces/teacher.interfaces';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { MessagesService } from 'src/app/services/messages.service';
import { LessonsService } from 'src/app/services/lessons.service';
import { ModalProperties } from 'src/app/constants/ids-modal-constants';
import { SharedService } from 'src/app/shared/services/shared.service';
import { BookingModalComponent } from './booking-modal/booking-modal.component';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-teacher-page',
  templateUrl: './teacher-page.component.html',
  styleUrls: ['./teacher-page.component.scss'],
})
export class TeacherPageComponent implements OnInit {
  teach: any;
  talksCount: number = 0;
  teachCount: number = 0;
  reservedLessons: LessonDetails [] = [];
  constructor(
    private activatedRoute: ActivatedRoute,
    private teachersService: TeachersService,
    private router: Router,
    private alertService: AlertService,
    private currentUserService: CurrentUserService,
    private messagesService: MessagesService,
    private lessonsService: LessonsService,
    private sharedService: SharedService,
    private formSwichService: FormSwichService,
  ) { }
  currentTeacher!: Teacher;
  alertTypes = AlertType;
  teacherId!: number;
  showVideo: boolean = false;
  languageLevelsStyles: { [key: string]: string } =
    this.teachersService.languageLevelsStyles;

  @ViewChild(BookingModalComponent) bookingModal!: BookingModalComponent;

  ngOnInit(): void {
    this.teacherId = +this.activatedRoute.snapshot.queryParamMap.get('teacher')!;

    this.teachersService.getTeacherById(this.teacherId)
      .subscribe(teacher => {
        this.currentTeacher = teacher;

        this.talksCount = teacher.languages.filter(
          (talk) => talk.usage === 'Talks'
        ).length;
        this.teachCount = teacher.languages.filter(
          (teach) => teach.usage === 'Teaches'
        ).length;
      })
  }

  watchVideo() {
    this.showVideo = true;
  }

  updateReservedLessons(newReservedLessons: any[]) {
    this.reservedLessons = newReservedLessons;
  }

  getClass(prop: any) {
    return this.languageLevelsStyles[prop] || 'level-a-1';
  }

  showAllTeachers() {
    this.router.navigate(['/teacher-directory']);
  }

  showModal(){
    this.bookingModal.modal = this.sharedService.invokeModal(ModalProperties.idBookingModal);
    this.bookingModal.modal.show();
  }

  bookLesson() {
    if(!this.currentUserService.isLoggedIn()){
      this.alertService.setAlert({
        type: this.alertTypes.info,
        text: ModalProperties.shouldLogged,
      });
    } else {
      this.showModal();
        this.formSwichService.bookingValue$.subscribe((types) => {
        this.bookingModal.typeComponent = types;
      });
        this.bookingModal.typeTutorComponent = undefined;
    }
  }

  sendMessage() {
    if(!this.currentUserService.isLoggedIn()){
      this.alertService.setAlert({
        type: this.alertTypes.info,
        text: ModalProperties.shouldLogged,
      });
    } else {
      this.messagesService.getUserIdAsTeacher(this.teacherId)
      .subscribe(userId => {
        this.router.navigate(['personal/messages/all-message'], { queryParams: { connectId: userId }} );
      })
    }
  }

  addToPreferred() {
    if(!this.currentUserService.isLoggedIn()){
      this.alertService.setAlert({
        type: this.alertTypes.info,
        text: ModalProperties.shouldLogged,
      });
    } else {
      this.lessonsService.saveTutor({teacherId: this.teacherId}).subscribe({
        next: () => { this.router.navigate(['/personal/lessons/saved-tutors']) },
        error: (error) => {
          this.alertService.setAlert({
            type: this.alertTypes.danger,
            text: error.message,
          })
        },
        complete: () => {}
      })
    } 
  }
}


