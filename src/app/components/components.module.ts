import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ComponentsRoutingModule } from './components-routing.module';
import { AuthModule } from '../auth-module/auth.module';
import { SharedModule } from '../shared/shared.module';
import { SwiperModule } from 'swiper/angular';
import { ImageCropperModule } from 'ngx-image-cropper';
import { NgxMaskModule } from 'ngx-mask';
import { DBConfig, NgxIndexedDBModule } from 'ngx-indexed-db';

const dbConfig: DBConfig = {
  name: 'VideoDB',
  version: 1,
  objectStoresMeta: [{
    store: 'Videos',
    storeConfig: { keyPath: 'id', autoIncrement: true },
    storeSchema: [
      { name: 'description', keypath: 'description', options: { unique: false } },
    ]
  }]
};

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
  HeaderTeacherFormsComponent,
  BeginningTeacherFormComponent,
  UploadPhotoComponent,
  UploadCertificateComponent,
  HigherEducationComponent,
  UploadVideoComponent,
  AvailabilityComponent,
  TeacherReviewsComponent,
  TeacherScheduleComponent,
  ScheduledLessonsComponent,
  CompletedLessonsComponent,
  BookedLessonsComponent,
  PricesTeacherFormComponent,
  SettingsComponent,      
  SettingsAccountComponent,
  SettingsEmailComponent,  
  SettingPasswordComponent,
  SettingsPaymentComponent,
  SettingsBalanceComponent,
} from './index';
import { TeacherSettingsComponent } from './teacher-settings/teacher-settings.component';
import { ProfileImageComponent } from './teacher-settings/profile-image/profile-image.component';
import { LanguagesTaughtComponent } from './teacher-settings/languages-taught/languages-taught.component';
import { CertificatesComponent } from './teacher-settings/certificates/certificates.component';
import { EducationComponent } from './teacher-settings/education/education.component';
import { AboutMeComponent } from './teacher-settings/about-me/about-me.component';
import { ClassScheduleComponent } from './teacher-settings/class-schedule/class-schedule.component';
import { CertificateValidateComponent } from './teacher-registration/upload-certificate/certificate-validate/certificate-validate.component';
import { EducationValidateComponent } from './teacher-registration/higher-education/education-validate/education-validate.component';
import { CertifSettingsValidComponent } from './teacher-settings/certificates/certif-settings-valid/certif-settings-valid.component';
import { EduSettingsValidComponent } from './teacher-settings/education/edu-settings-valid/edu-settings-valid.component';
import { SavedTeachersComponent } from './lessons/saved-teachers/saved-teachers.component';
import { VerifyNoticeComponent } from './teacher-settings/verify-notice/verify-notice.component';
import { TranslateComponent } from './header/translate/translate.component';
import { CurrencyComponent } from './header/currency/currency.component';
import { BalanceComponent } from './header/balance/balance.component';
import { CountersBlockComponent } from './header/counters-block/counters-block.component';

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
    HeaderTeacherFormsComponent,
    BeginningTeacherFormComponent,
    UploadPhotoComponent,
    UploadCertificateComponent,
    HigherEducationComponent,
    UploadVideoComponent,
    AvailabilityComponent,
    PricesTeacherFormComponent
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
    HeaderTeacherFormsComponent,
    BeginningTeacherFormComponent,
    UploadPhotoComponent,
    UploadCertificateComponent,
    HigherEducationComponent,
    UploadVideoComponent,
    AvailabilityComponent,
    ScheduledLessonsComponent,
    CompletedLessonsComponent,
    BookedLessonsComponent,
    PricesTeacherFormComponent,
    SettingsComponent,
    SettingsAccountComponent,
    SettingsEmailComponent,
    SettingPasswordComponent,
    SettingsPaymentComponent,
    SettingsBalanceComponent,
    TeacherSettingsComponent,
    ProfileImageComponent,
    LanguagesTaughtComponent,
    CertificatesComponent,
    EducationComponent,
    AboutMeComponent,
    ClassScheduleComponent,
    CertificateValidateComponent,
    EducationValidateComponent,
    CertifSettingsValidComponent,
    EduSettingsValidComponent,
    SavedTeachersComponent,
    VerifyNoticeComponent,
    TranslateComponent,
    CurrencyComponent,
    BalanceComponent,
    CountersBlockComponent,
  ],
  imports: [
    CommonModule,
    ComponentsRoutingModule,
    AuthModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    ImageCropperModule,
    SwiperModule,
    NgxMaskModule.forRoot(),
    NgxIndexedDBModule.forRoot(dbConfig)
  ],

})
export class ComponentsModule {}
