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
import { HeaderTutorFormsComponent } from './tutor-registration/header-tutor-forms/header-tutor-forms.component';
import { BeginningTutorFormComponent } from './tutor-registration/beginning-tutor-form/beginning-tutor-form.component';
import { UploadPhotoComponent } from './tutor-registration/upload-photo/upload-photo.component';
import { UploadCertificateComponent } from './tutor-registration/upload-certificate/upload-certificate.component';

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
    UploadPhotoComponent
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
  ],
  imports: [ CommonModule, ComponentsRoutingModule, AuthModule, FormsModule, ReactiveFormsModule ],
})
export class ComponentsModule {}
