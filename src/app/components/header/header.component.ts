import { Component, ContentChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { ModalComponent } from 'src/app/pages/modal/modal.component';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { selectChange } from 'src/app/reducers/change-template/change.selectors';
import { SharedService } from 'src/app/shared/services/shared.service';
import { ID_MODAL_FORMS } from 'src/app/constants/ids-modal-constants';
import { AuthService } from 'src/app/auth-module/auth.service';
import { Router } from '@angular/router';
import { CurrentUserService } from 'src/app/services/current-user.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  changeTemplate!: boolean;

  constructor(
    private formSwichService: FormSwichService,
    private sharedService: SharedService,
    private store$: Store<ChangeState>,
    private authService: AuthService,
    private currentUserService: CurrentUserService,
    private router: Router
  ) {
    this.store$
      .select(selectChange)
      .subscribe((value) => (this.changeTemplate = value));
  }

  @ContentChild(ModalComponent) Content_Modal!: ModalComponent;

  showModal(){
    this.Content_Modal.modal = this.sharedService.invokeModal(ID_MODAL_FORMS);
    this.Content_Modal.modal.show();
  }

  logIn() {
    this.showModal();
    this.formSwichService.userValue$.subscribe((types) => {
      this.Content_Modal.typeComponent = types;
    });
    this.Content_Modal.typeTutorComponent = undefined;
  }

  logOut(){
    this.authService.logOut().subscribe(() => {
      this.currentUserService.clearSession();
      this.router.navigate(['']);
    });
  }

  becomeTeacher(){
    this.showModal();
    this.formSwichService.tutorValue$.subscribe((types) => {
      this.Content_Modal.typeTutorComponent = types
    })
    this.Content_Modal.typeComponent = undefined;
  }
}
