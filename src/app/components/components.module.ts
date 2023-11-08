import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComponentsRoutingModule } from './components-routing.module';
import { AuthModule } from '../auth-module/auth.module';

import {
  FaqComponent,
  FooterComponent,
  HeaderComponent,
  ReviewsComponent,
  TeachersComponent,
  GoalsComponent,
  InterestsComponent,
  LanguagesComponent,
  LevelsComponent,
  PaintedDirective,
  SubNavComponent,
  MessagesComponent,
  MessageItemComponent,
  LessonsComponent,
  ChatBoxComponent
} from './index';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TeacherReviewsComponent } from './teacher-reviews/teacher-reviews.component';
import { TeacherScheduleComponent } from './teacher-schedule/teacher-schedule.component';
import { ScheduledLessonsComponent } from './lessons/scheduled-lessons/scheduled-lessons.component';
import { CompletedLessonsComponent } from './lessons/completed-lessons/completed-lessons.component';
import { BookedLessonsComponent } from './lessons/booked-lessons/booked-lessons.component';

@NgModule({
  exports: [
    FaqComponent,
    FooterComponent,
    HeaderComponent,
    ReviewsComponent,
    TeachersComponent,
    GoalsComponent,
    InterestsComponent,
    LanguagesComponent,
    LevelsComponent,
    TeacherReviewsComponent,
    TeacherScheduleComponent,
    PaintedDirective,
    SubNavComponent,
    MessagesComponent,
    LessonsComponent
  ],
  declarations: [
    FaqComponent,
    FooterComponent,
    HeaderComponent,
    ReviewsComponent,
    TeachersComponent,
    GoalsComponent,
    InterestsComponent,
    LanguagesComponent,
    LevelsComponent,
    TeacherReviewsComponent,
    TeacherScheduleComponent,
    PaintedDirective,
    SubNavComponent,
    MessagesComponent,
    MessageItemComponent,
    LessonsComponent,
    ChatBoxComponent,
    ScheduledLessonsComponent,
    CompletedLessonsComponent,
    BookedLessonsComponent,
  ],
  imports: [ CommonModule, ComponentsRoutingModule, AuthModule, FormsModule, ReactiveFormsModule ],
})
export class ComponentsModule {}
