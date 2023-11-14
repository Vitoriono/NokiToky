import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainPageComponent } from './pages/main-page/main-page.component';
import { TeacherPageComponent } from './pages/teacher-page/teacher-page.component';

const routes: Routes = [
  { path: '', component: MainPageComponent },
  { path: 'teacher-page', component: TeacherPageComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
