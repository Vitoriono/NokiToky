import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainPageComponent } from './pages/main-page/main-page.component';
import { TeacherPageComponent } from './pages/teacher-page/teacher-page.component';
import { TeacherDirectoryComponent } from './pages/teacher-directory/teacher-directory.component';
import { ResetPasswordComponent } from './auth-module/reset-password/reset-password.component';


const routes: Routes = [
  { path: '', component: MainPageComponent },
  { path: 'teacher-page', component: TeacherPageComponent },
  { path: 'teacher-directory', component: TeacherDirectoryComponent},
  { path: 'uk/auth/password-restore', component: ResetPasswordComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
