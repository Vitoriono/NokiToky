import { NgModule } from '@angular/core';
import { AuthComponent } from './auth/auth.component';
import { CommonModule } from '@angular/common';
import { RegistComponent } from './regist/regist.component';

import { AuthRoutingModule } from './auth-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { ComponentsModule } from '../components/components.module';

@NgModule({
  exports: [AuthComponent, RegistComponent],

  declarations: [AuthComponent, RegistComponent],

  imports: [
    CommonModule,
    // ComponentsModule,
    AuthRoutingModule,
    FormsModule,
    ReactiveFormsModule,
  ],
})
export class AuthModule {}
