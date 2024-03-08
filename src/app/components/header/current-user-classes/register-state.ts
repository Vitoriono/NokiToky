import { Injectable } from "@angular/core";
import { AuthService } from "src/app/auth-module/auth.service";
import { SharedService } from "src/app/shared/services/shared.service";

@Injectable()
export class RegisterState {
  constructor(
    private sharedService: SharedService,
    private authService: AuthService,
  ) 
  { }
  invokeModal = this.sharedService
  authenticate = this.authService
}