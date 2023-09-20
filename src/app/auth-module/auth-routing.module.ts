import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RegistComponent } from './regist/regist.component';
import { AuthComponent } from './auth/auth.component';
import { LanguagesComponent } from './wizards/languages/languages.component';
import { LevelsComponent } from './wizards/levels/levels.component';
import { GoalsComponent } from './wizards/goals/goals.component';
import { InterestsComponent } from './wizards/interests/interests.component';
// import { PersonalAreaComponent } from '../personal-area/personal-area.component';

const routes: Routes = [
  // {
  //   path: 'main',
  //   component: PersonalAreaComponent,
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
