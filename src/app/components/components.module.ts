import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ComponentsRoutingModule } from './components-routing.module';
import { AuthModule } from '../auth-module/auth.module';
import { SharedModule } from '../shared/shared.module';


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
  TeacherReviewsComponent,
  TeacherScheduleComponent,
  ScheduledLessonsComponent,
  CompletedLessonsComponent,
  BookedLessonsComponent
} from './index';
import { ImageCropperModule } from 'ngx-image-cropper';
import { PricesTutorFormComponent } from './tutor-registration/prices-tutor-form/prices-tutor-form.component';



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
    SubNavComponent,
    MessagesComponent,
    LessonsComponent,
    HeaderTutorFormsComponent,
    BeginningTutorFormComponent,
    UploadPhotoComponent,
    UploadCertificateComponent,
    HigherEducationComponent,
    UploadVideoComponent,
    AvailabilityComponent,
    PricesTutorFormComponent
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
    ScheduledLessonsComponent,
    CompletedLessonsComponent,
    BookedLessonsComponent,
    PricesTutorFormComponent
  ],
  imports: [
    CommonModule,
    ComponentsRoutingModule,
    AuthModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    ImageCropperModule
  ],
})
export class ComponentsModule {}
