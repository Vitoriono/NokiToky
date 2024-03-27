import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainPageComponent } from './main-page/main-page.component';
import { PagesRoutingModule } from './pages-routing.module';
import { ComponentsModule } from '../components/components.module';
import { TeacherPageComponent } from './teacher-page/teacher-page.component';
import { ModalComponent } from './modal/modal.component';
import { PersonalPageComponent } from './personal-page/personal-page.component';
import { AuthModule } from '../auth-module/auth.module';
import { TeacherDirectoryComponent } from './teacher-directory/teacher-directory.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FiltersBlockComponent } from './teacher-directory/filters-block/filters-block.component';
import { SharedModule } from '../shared/shared.module';
import { BookingModalComponent } from './teacher-page/booking-modal/booking-modal.component';
import { BookingBeginComponent } from './teacher-page/booking-cards/booking-begin/booking-begin.component';
import { BookingCalendarComponent } from './teacher-page/booking-cards/booking-calendar/booking-calendar.component';
import { BookingCompletedComponent } from './teacher-page/booking-cards/booking-completed/booking-completed.component';
import { ProgressAxisComponent } from './teacher-page/booking-cards/progress-axis/progress-axis.component';


@NgModule({
  exports: [MainPageComponent, ModalComponent, PersonalPageComponent],
  declarations: [
    MainPageComponent, 
    TeacherPageComponent, 
    ModalComponent, 
    PersonalPageComponent, 
    TeacherDirectoryComponent, 
    FiltersBlockComponent, 
    BookingModalComponent, 
    BookingBeginComponent,
    BookingCalendarComponent, 
    BookingCompletedComponent, ProgressAxisComponent
  ],
  imports: [
    CommonModule, 
    PagesRoutingModule, 
    ComponentsModule, 
    AuthModule, 
    FormsModule,  
    FormsModule,
    ReactiveFormsModule,
    SharedModule
  ],
})
export class PagesModule {}
