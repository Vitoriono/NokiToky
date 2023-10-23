import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainPageComponent } from './main-page/main-page.component';
import { PagesRoutingModule } from './pages-routing.module';
import { ComponentsModule } from '../components/components.module';
import {  PersonalPageComponent } from './personal-page/personal-page.component';


@NgModule({
  exports: [MainPageComponent, PersonalPageComponent],
  declarations: [MainPageComponent, PersonalPageComponent],
  imports: [CommonModule, PagesRoutingModule, ComponentsModule],
})
export class PagesModule {}
