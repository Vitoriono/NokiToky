import { Component, ContentChild, effect } from '@angular/core';
import { ModalComponent } from 'src/app/pages/modal/modal.component';
import { ModalProperties } from 'src/app/constants/alert-messages';
import { Router } from '@angular/router';
import { selectCurrentUser } from 'src/app/reducers/change-template/change.selectors';
import { LogOutCurrentUser } from 'src/app/reducers/change-template/change.actions';
import { TeacherAccountSettings } from 'src/app/interfaces/teacher-settings.interfaces';
import { UserAccountSettings } from 'src/app/interfaces/user-settings.interfaces';
import { UserState } from './current-user-classes/user-state';
import { RegisterState } from './current-user-classes/register-state';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  providers: [UserState, RegisterState]
})

export class HeaderComponent {
  constructor(
    private router: Router,
    private registrateState: RegisterState,
    private userState: UserState,
  ) 
  {
    this.userState.globalStore
      .select(selectCurrentUser)
      .subscribe((value) => {
        this.currentUser = value

        if(this.currentUser)
          this.isTeacher = value?.isTeacher;
        
        if(value?.avatar){
          this.avatar = value?.avatar;
        } else {
          this.avatar = "assets/images/alter_img.svg"
        }
      });
  }

  currentUser: UserAccountSettings | undefined;
  isTeacher: boolean | undefined = false;
  currentAccountTeacher: TeacherAccountSettings | undefined;
  @ContentChild(ModalComponent) Content_Modal!: ModalComponent;
    
  mobMenuVisible: boolean = false;
  mobMenuBgVisible: boolean = false;
  accountMenuVisible: boolean = false;
  avatar: string | null | undefined;
 
  toggleBurgerMenu(): void {
    this.mobMenuVisible = !this.mobMenuVisible;
    this.mobMenuBgVisible = !this.mobMenuBgVisible;
  }
    
  ngOnInit(){
    this.registrateState.authenticate.showOrHideList();
  }
    
  toggleAccountMenu(): void {
    this.accountMenuVisible = !this.accountMenuVisible;
  }

  ngAfterContentInit(){
    this.registrateState.invokeModal.contentModal = this.Content_Modal;
  }

  showTeacherDectory() {
    this.router.navigate(['/teacher-directory']);
  }

  showModal(){
    this.Content_Modal.modal = this.registrateState.invokeModal.invokeModal(ModalProperties.idModalForms);
    this.Content_Modal.modal.show();
  }

  becomeTeacher(){
    this.showModal();
    if(!this.currentUser){
      this.userState.formSwich.userValue$.subscribe((types) => {
        this.Content_Modal.typeComponent = types;
      });
      this.Content_Modal.typeTeacherComponent = undefined;
    } else {
      this.userState.formSwich.teacherValue$.subscribe((types) => {
        this.Content_Modal.typeTeacherComponent = types
      })
      this.Content_Modal.typeComponent = undefined;
    }
  }

  logIn() {
    this.showModal();
    this.userState.formSwich.userValue$.subscribe((types) => {
      this.Content_Modal.typeComponent = types;
    });
    this.Content_Modal.typeTeacherComponent = undefined;

    this.accountMenuVisible = false;
  }

  logOut(){
    this.registrateState.authenticate.logOut().subscribe(() => {
      this.router.navigate(['']);
      this.userState.globalStore.dispatch(new LogOutCurrentUser());
      this.userState.currentUser.clearUser();
    });
    this.isTeacher = false;

    this.accountMenuVisible = false;
  }
}
