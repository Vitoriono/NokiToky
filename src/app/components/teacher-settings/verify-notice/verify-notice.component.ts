import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { TeacherAccountSettings } from 'src/app/interfaces/teacher-settings.interfaces';
import { CurrentTeacherService } from 'src/app/services/current-teacher.service';

@Component({
  selector: 'app-verify-notice',
  templateUrl: './verify-notice.component.html',
  styleUrls: ['./verify-notice.component.scss']
})
export class VerifyNoticeComponent {
  constructor(private currentTeacherService: CurrentTeacherService) {}

  currentTeacher$!: Observable<TeacherAccountSettings>;

  ngOnInit(): void {
    this.currentTeacher$ = this.currentTeacherService.getCurrentTeacherSettings();
  }
}
