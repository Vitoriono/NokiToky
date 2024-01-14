import { NgModule } from '@angular/core';
import { AuthComponent } from './auth/auth.component';
import { CommonModule } from '@angular/common';
import { RegistrationComponent } from './registration/registration.component';
import { PasswordRecoveryComponent } from './password-recovery/password-recovery.component';
import { AuthRoutingModule } from './auth-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { ValidateNotice } from './registration/validate-notice/validate-notice.component';
import { AuthValidateComponent } from './auth/auth-validate/auth-validate.component';



@NgModule({
  exports: [AuthComponent, RegistrationComponent, PasswordRecoveryComponent, ValidateNotice],

  declarations: [AuthComponent, RegistrationComponent, PasswordRecoveryComponent, ResetPasswordComponent, ValidateNotice, AuthValidateComponent],

  imports: [CommonModule, AuthRoutingModule, FormsModule, ReactiveFormsModule, SharedModule],
})
export class AuthModule {}
