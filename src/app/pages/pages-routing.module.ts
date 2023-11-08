import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PersonalPageComponent } from './personal-page/personal-page.component';
import { MessagesComponent } from '../components/message-components/messages/messages.component';
import { LessonsComponent } from '../components/lessons/lessons.component';
import { SettingsComponent } from '../components/settings/settings.component';

const routes: Routes = [
  {
    path: 'personal',
    component: PersonalPageComponent,
    children: [
      { path: '', component: MessagesComponent },
      { path: 'lessons', component: LessonsComponent },
      { path: 'settings', component: SettingsComponent },
      // This component is empty, only for example.
      // It should be replaced.
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {}
