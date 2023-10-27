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

import { SubNavComponent } from './sub-nav/sub-nav.component';
import { MessagesComponent } from './message-components/messages/messages.component';
import { MessageItemComponent } from './message-components/message-item/message-item.component';
import { LessonsComponent } from './lessons/lessons.component';
import { ChatBoxComponent } from './message-components/chat-box/chat-box.component';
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
  imports: [CommonModule, ComponentsRoutingModule, AuthModule],
})
export class ComponentsModule {}
