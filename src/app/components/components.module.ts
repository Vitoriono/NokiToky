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
  ],
  imports: [CommonModule, ComponentsRoutingModule],
})
export class ComponentsModule {}
