import { Injectable } from "@angular/core";
import { Store } from "@ngrx/store";
import { ChangeState } from "src/app/reducers/change-template/change.reducer";
import { CurrentUserService } from "src/app/services/current-user.service";
import { FormSwichService } from "src/app/shared/form-switch/form-swich.service";

@Injectable()
export class UserState {
  constructor(
    private currentUserService: CurrentUserService,
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
  ) {  }

  currentUser = this.currentUserService
  formSwich = this.formSwichService
  globalStore = this.store$
}
