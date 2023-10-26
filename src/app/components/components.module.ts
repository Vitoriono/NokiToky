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
} from './index';


import { TeacherReviewsComponent } from './teacher-reviews/teacher-reviews.component';
import { TeacherScheduleComponent } from './teacher-schedule/teacher-schedule.component';
import { SubNavComponent } from './sub-nav/sub-nav.component';
import { MessagesComponent } from './message-components/messages/messages.component';
import { MessageItemComponent } from './message-components/message-item/message-item.component';
import { LessonsComponent } from './lessons/lessons.component';
import { ChatBoxComponent } from './message-components/chat-box/chat-box.component';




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
  ],
  imports: [CommonModule, ComponentsRoutingModule, AuthModule],
})
export class ComponentsModule {}
