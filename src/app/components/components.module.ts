import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComponentsRoutingModule } from './components-routing.module';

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
} from './index';
import { TeacherPageComponent } from '../pages/teacher-page/teacher-page.component';
import { TeachersScheduleComponent } from './teachers-schedule/teachers-schedule.component';
import { TeachersReviewsComponent } from './teachers-reviews/teachers-reviews.component';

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
    TeacherPageComponent,
    TeachersScheduleComponent,
    TeachersReviewsComponent,
  ],
  imports: [CommonModule, ComponentsRoutingModule],
})
export class ComponentsModule {}
