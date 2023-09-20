import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PersonalAreaComponent } from './personal-area/personal-area.component';
import { InterestsComponent } from './auth-module/wizards/interests/interests.component';

const routes: Routes = [
  { path: '', component: PersonalAreaComponent },
  { path: 'another', component: InterestsComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
