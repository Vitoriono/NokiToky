import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PersonalPageComponent } from './personal-page/personal-page.component';
import { MessagesComponent } from '../components/message-components/messages/messages.component';
import { LessonsComponent } from '../components/lessons/lessons.component';
import { MessageItemComponent } from '../components/message-components/message-item/message-item.component';
import { SettingsComponent } from '../components/settings/settings.component';
import { authGuard } from '../shared/services/auth.guard';
import { TeacherSettingsComponent } from '../components/teacher-settings/teacher-settings.component';
import { BookedLessonsComponent, CompletedLessonsComponent, ScheduledLessonsComponent } from '../components';
import { SavedTeachersComponent } from '../components/lessons/saved-teachers/saved-teachers.component';

const routes: Routes = [
  {
    path: 'personal',
    component: PersonalPageComponent,
    // canActivate: [authGuard],
    children: [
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
          {path: 'saved-tutors', component: SavedTeachersComponent},
        ]
      },
      { path: 'settings', component: SettingsComponent },
      { path: '', redirectTo: 'settings' , pathMatch: 'full' },
      { path: 'teacher-settings', component: TeacherSettingsComponent}
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {}
