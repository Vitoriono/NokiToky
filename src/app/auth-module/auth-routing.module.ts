import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RegistComponent } from './regist/regist.component';
import { AuthComponent } from './auth/auth.component';
import { LanguagesComponent } from '../components/wizards/languages/languages.component';
import { LevelsComponent } from '../components/wizards/levels/levels.component';
import { GoalsComponent } from '../components/wizards/goals/goals.component';
import { InterestsComponent } from '../components/wizards/interests/interests.component';
import { MainPageComponent } from '../pages/main-page/main-page.component';

const routes: Routes = [
  // {
  //   path: '',
  //   component: MainPageComponent,
  //   children: [
  //     { path: 'auth', component: AuthComponent },
  //     { path: 'regist', component: RegistComponent },
  //     { path: 'languages', component: LanguagesComponent },
  //     { path: 'levels', component: LevelsComponent },
  //     { path: 'goals', component: GoalsComponent },
  //     { path: 'interests', component: InterestsComponent },
  //   ],
  // },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}
