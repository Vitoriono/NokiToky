import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainPageComponent } from './pages/main-page/main-page.component';
import { AuthComponent } from './auth-module/auth/auth.component';
import { RegistrationComponent } from './auth-module/registration/registration.component';
import { PasswordRecoveryComponent } from './auth-module/password-recovery/password-recovery.component';
import {
  GoalsComponent,
  InterestsComponent,
  LanguagesComponent,
  LevelsComponent,
} from './components';
import { TeacherPageComponent } from './pages/teacher-page/teacher-page.component';


const routes: Routes = [
  { path: '', component: MainPageComponent },
  { path: 'teacher-page', component: TeacherPageComponent },

  {
    path: '',
    component: MainPageComponent,
    children: [
      { path: 'auth', component: AuthComponent },
      { path: 'regist', component: RegistrationComponent },
      { path: 'password-recovery', component: PasswordRecoveryComponent },
      { path: 'languages', component: LanguagesComponent },
      { path: 'levels', component: LevelsComponent },
      { path: 'goals', component: GoalsComponent },
      { path: 'interests', component: InterestsComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
