import { Injectable } from "@angular/core";
import { AuthService } from "src/app/auth-module/auth.service";
import { TeacherRegistrationService } from "src/app/services/teacher-registration.service";
import { SharedService } from "src/app/shared/services/shared.service";

@Injectable()
export class RegisterState {
  constructor(
    private sharedService: SharedService,
    private teacherRegistration: TeacherRegistrationService,
    private authService: AuthService,
  ) 
  { }
  invokeModal = this.sharedService
  registration =  this.teacherRegistration
  authenticate = this.authService
}