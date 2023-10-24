import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainPageComponent } from './main-page/main-page.component';
import { PagesRoutingModule } from './pages-routing.module';
import { ComponentsModule } from '../components/components.module';
import { PersonalPageComponent } from './personal-page/personal-page.component';
import { ModalComponent } from './modal/modal.component';
import { AuthModule } from '../auth-module/auth.module';

@NgModule({
  exports: [MainPageComponent, ModalComponent, PersonalPageComponent],
  declarations: [MainPageComponent, ModalComponent, PersonalPageComponent],
  imports: [CommonModule, PagesRoutingModule, ComponentsModule, AuthModule],

})
export class PagesModule {}
