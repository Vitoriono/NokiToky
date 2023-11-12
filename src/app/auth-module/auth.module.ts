import { NgModule } from '@angular/core';
import { AuthComponent } from './auth/auth.component';
import { CommonModule } from '@angular/common';
import { RegistrationComponent } from './registration/registration.component';

import { AuthRoutingModule } from './auth-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { PasswordRecoveryComponent } from './password-recovery/password-recovery.component';

@NgModule({
  exports: [AuthComponent, RegistrationComponent, PasswordRecoveryComponent],

  declarations: [AuthComponent, RegistrationComponent, PasswordRecoveryComponent],

  imports: [CommonModule, AuthRoutingModule, FormsModule, ReactiveFormsModule, SharedModule],
})
export class AuthModule {}
