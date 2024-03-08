import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PersonalPageComponent } from './personal-page/personal-page.component';
import { MessagesComponent } from '../components/message-components/messages/messages.component';
import { LessonsComponent } from '../components/lessons/lessons.component';
import { MessageItemComponent } from '../components/message-components/message-item/message-item.component';
import { SettingsComponent } from '../components/settings/settings.component';
import { authGuard } from '../shared/services/auth.guard';
import { TeacherSettingsComponent } from '../components/teacher-settings/teacher-settings.component';
import { BookedLessonsComponent, CompletedLessonsComponent, ScheduledLessonsComponent, SettingPasswordComponent, SettingsAccountComponent, SettingsBalanceComponent, SettingsEmailComponent, TeacherScheduleComponent } from '../components';
import { SavedTeachersComponent } from '../components/lessons/saved-teachers/saved-teachers.component';
import { AboutMeComponent } from '../components/teacher-settings/about-me/about-me.component';
import { CertificatesComponent } from '../components/teacher-settings/certificates/certificates.component';
import { EducationComponent } from '../components/teacher-settings/education/education.component';
import { LanguagesTaughtComponent } from '../components/teacher-settings/languages-taught/languages-taught.component';
import { ProfileImageComponent } from '../components/teacher-settings/profile-image/profile-image.component';
import { ClassScheduleComponent } from '../components/teacher-settings/class-schedule/class-schedule.component';

const routes: Routes = [
  {
    path: 'personal',
    component: PersonalPageComponent,
    // canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'settings/account' , pathMatch: 'full' },

      {
        path: 'messages',
        redirectTo: 'messages/all-message',
        pathMatch: 'full',  
      },
      {
        path: 'messages',
        component: MessagesComponent,
        children: [{ path: ':id-message', component: MessageItemComponent }],
      },


      {
        path: 'lessons',
        redirectTo: 'lessons/sheduled',
        pathMatch: 'full',
      },
      { path: 'lessons', 
        component: LessonsComponent,
        children: [
          {path: 'sheduled', component: ScheduledLessonsComponent},
          {path: 'completed', component: CompletedLessonsComponent},
          {path: 'booked', component: BookedLessonsComponent},
          {path: 'saved-teachers', component: SavedTeachersComponent},
        ]
      },

      { 
        path: 'settings',
        redirectTo: 'settings/account', 
        pathMatch: 'full' 
      },
      { path: 'settings', 
        component: SettingsComponent, 
        children: [
          {path: 'account', component: SettingsAccountComponent},
          {path: 'email', component: SettingsEmailComponent},
          {path: 'password', component: SettingPasswordComponent},
          {path: 'balance', component: SettingsBalanceComponent},
        ]
      },

      
      { 
        path: 'teacher-settings',
        redirectTo: 'teacher-settings/profile-image', 
        pathMatch: 'full' 
      },
      { path: 'teacher-settings', 
        component: TeacherSettingsComponent,
        children: [
          {path: 'profile-image', component: ProfileImageComponent},
          {path: 'language-taught', component: LanguagesTaughtComponent},
          {path: 'certificates', component: CertificatesComponent},
          {path: 'education', component: EducationComponent},
          {path: 'about-me', component: AboutMeComponent},
          {path: 'schedule', component: ClassScheduleComponent},
        ]     
      }
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {}
