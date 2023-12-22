import { Component, ContentChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { ModalComponent } from 'src/app/pages/modal/modal.component';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { SharedService } from 'src/app/shared/services/shared.service';
import { ID_MODAL_FORMS } from 'src/app/constants/ids-modal-constants';
import { AuthService } from 'src/app/auth-module/auth.service';
import { Router } from '@angular/router';
import { ICurrentUser } from 'src/app/interfaces/current-user.interface';
import { selectCurrentUser } from 'src/app/reducers/change-template/change.selectors';
import { LogOutCurrentUser } from 'src/app/reducers/change-template/change.actions';
import { CurrentUserService } from 'src/app/services/current-user.service';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  constructor(
    private formSwichService: FormSwichService,
    private sharedService: SharedService,
    private store$: Store<ChangeState>,
    private authService: AuthService,
    private router: Router,
    private currentUserService: CurrentUserService
    ) {
      this.store$
        .select(selectCurrentUser)
        .subscribe((value) => (this.currentUser = value));
    }
    
  currentUser: ICurrentUser | undefined;
  currentBalance: string = '00.00'; 
  @ContentChild(ModalComponent) Content_Modal!: ModalComponent;

  mobMenuVisible: boolean = false;
  mobMenuBgVisible: boolean = false;
  showSubMenu: string = '';
  accountMenuVisible: boolean = false;

  toggleBurgerMenu(): void {
    this.mobMenuVisible = !this.mobMenuVisible;
    this.mobMenuBgVisible = !this.mobMenuBgVisible;
  }
  
  toggleSubMenu(menuItem: string) {
    if (this.showSubMenu === menuItem) {
      this.showSubMenu = '';
    } else {
      this.showSubMenu = menuItem;
    }
  }

  toggleAccountMenu(): void {
    this.accountMenuVisible = !this.accountMenuVisible;
  }

  ngOnInit(){}

  showModal(){
    this.Content_Modal.modal = this.sharedService.invokeModal(ID_MODAL_FORMS);
    this.Content_Modal.modal.show();
  }

  showTeacherDectory() {
    this.router.navigate(['/teacher-directory']);
  }

  becomeTeacher(){
    this.showModal();
    this.formSwichService.tutorValue$.subscribe((types) => {
      this.Content_Modal.typeTutorComponent = types
    })
    this.Content_Modal.typeComponent = undefined;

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
      this.router.navigate(['']);
      this.store$.dispatch(new LogOutCurrentUser());
      this.currentUserService.clearUser();
    });
  }
}
