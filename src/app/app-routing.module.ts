import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { InterestsComponent } from './auth-module/wizards/interests/interests.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
