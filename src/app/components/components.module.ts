import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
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
  ChatBoxComponent,
  HeaderTutorFormsComponent,
  BeginningTutorFormComponent,
  UploadPhotoComponent,
  UploadCertificateComponent,
  HigherEducationComponent,
  UploadVideoComponent,
  AvailabilityComponent
} from './index';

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
    LessonsComponent,
    HeaderTutorFormsComponent,
    BeginningTutorFormComponent,
    UploadPhotoComponent,
    UploadCertificateComponent,
    HigherEducationComponent,
    UploadVideoComponent,
    AvailabilityComponent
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
    HeaderTutorFormsComponent,
    BeginningTutorFormComponent,
    UploadPhotoComponent,
    UploadCertificateComponent,
    HigherEducationComponent,
    UploadVideoComponent,
    AvailabilityComponent,
  ],
  imports: [
    CommonModule,
    ComponentsRoutingModule,
    AuthModule,
    FormsModule,
    ReactiveFormsModule,
  ],
})
export class ComponentsModule {}
