import { NgModule } from '@angular/core';
import { AuthComponent } from './auth/auth.component';
import { CommonModule } from '@angular/common';
import { RegistComponent } from './regist/regist.component';
import { LanguagesComponent } from './wizards/languages/languages.component';
import { LevelsComponent } from './wizards/levels/levels.component';
import { GoalsComponent } from './wizards/goals/goals.component';
import { InterestsComponent } from './wizards/interests/interests.component';
import { AuthNavigateComponent } from './auth-navigate/auth-navigate.component';
import { AuthRoutingModule } from './auth-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  exports: [
    AuthComponent,
    RegistComponent,
    LanguagesComponent,
    LevelsComponent,
    GoalsComponent,
    InterestsComponent,
    AuthNavigateComponent,
  ],

  declarations: [
    AuthComponent,
    RegistComponent,
    LanguagesComponent,
    LevelsComponent,
    GoalsComponent,
    InterestsComponent,
    AuthNavigateComponent,
  ],

  imports: [CommonModule, AuthRoutingModule, FormsModule, ReactiveFormsModule],
})
export class AuthModule {}
