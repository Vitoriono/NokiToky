import { Injectable } from "@angular/core";
import { Store } from "@ngrx/store";
import { ChangeState } from "src/app/reducers/change-template/change.reducer";
import { UserService } from "src/app/services/user.service";
import { FormSwichService } from "src/app/shared/form-switch/form-swich.service";

@Injectable()
export class UserState {
  constructor(
    private userService: UserService,
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
  ) {  }

  currentUser = this.userService
  formSwich = this.formSwichService
  globalStore = this.store$
}
