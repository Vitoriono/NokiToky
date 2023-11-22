import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ComponentsRoutingModule } from './components-routing.module';
import { AuthModule } from '../auth-module/auth.module';
import { SharedModule } from '../shared/shared.module';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ImageCropperModule } from 'ngx-image-cropper';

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

import { SubNavComponent } from './sub-nav/sub-nav.component';
import { MessagesComponent } from './message-components/messages/messages.component';
import { MessageItemComponent } from './message-components/message-item/message-item.component';
import { LessonsComponent } from './lessons/lessons.component';
import { ChatBoxComponent } from './message-components/chat-box/chat-box.component';
import { ScheduledLessonsComponent } from './lessons/scheduled-lessons/scheduled-lessons.component';
import { CompletedLessonsComponent } from './lessons/completed-lessons/completed-lessons.component';
import { BookedLessonsComponent } from './lessons/booked-lessons/booked-lessons.component';
import { SettingsComponent } from './settings/settings.component';
import { SettingsAccountComponent } from './settings/settings-account/settings-account.component';
import { SettingsEmailComponent } from './settings/settings-email/settings-email.component';
import { SettingPasswordComponent } from './settings/setting-password/setting-password.component';
import { SettingsPaymentComponent } from './settings/settings-payment/settings-payment.component';
import { SettingsBalanceComponent } from './settings/settings-balance/settings-balance.component';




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
    LessonsComponent,,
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
    SettingsComponent,
    SettingsAccountComponent,
    SettingsEmailComponent,
    SettingPasswordComponent,
    SettingsPaymentComponent,
    SettingsBalanceComponent,
  ],
  imports: [
    CommonModule,
    ComponentsRoutingModule,
    AuthModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    ImageCropperModule
  , FormsModule, ReactiveFormsModule, ImageCropperModule],
})
export class ComponentsModule {}
