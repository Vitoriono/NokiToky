import { Component, ContentChild, effect } from '@angular/core';
import { ModalComponent } from 'src/app/pages/modal/modal.component';
import { ModalProperties } from 'src/app/constants/ids-modal-constants';
import { Router } from '@angular/router';
import { selectCurrentUser } from 'src/app/reducers/change-template/change.selectors';
import { LogOutCurrentUser } from 'src/app/reducers/change-template/change.actions';
import { TeacherAccountSettings } from 'src/app/interfaces/teacher-settings.interfaces';
import { UserAccountSettings } from 'src/app/interfaces/user-settings.interfaces';
import { UserState } from './current-user-classes/user-state';
import { RegisterState } from './current-user-classes/register-state';
import { LikeMessageCounter } from './current-user-classes/like-message-counters';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  providers: [UserState, RegisterState, LikeMessageCounter]
})

export class HeaderComponent {
  constructor(
    private router: Router,
    private registrateState: RegisterState,
    private userState: UserState,
    private likeMessageCounter: LikeMessageCounter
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
          this.unreadMessages = 0;
          this.likeMessageCounter.messageCounter.calculateAmountUnreads().subscribe(amount => {
            this.unreadMessages = amount;
          })
        });

        this.likeMessageCounter.messageCounter.recanculateItemValue$.subscribe((item) => {
        this.unreadMessages  = this.unreadMessages - item;
      })

    this.setAndUpdateSavedTutorsCount();
  }

  currentUser: UserAccountSettings | undefined;
  isTeacher: boolean | undefined = false;
  currentAccountTeacher: TeacherAccountSettings | undefined;
  currentBalance: string = '00.00'; 
  @ContentChild(ModalComponent) Content_Modal!: ModalComponent;
    
  mobMenuVisible: boolean = false;
  mobMenuBgVisible: boolean = false;
  // showSubMenu: string = '';
  accountMenuVisible: boolean = false;
  avatar: string | null | undefined;
  unreadMessages!: number;
  savedTeachersCount!: number;
    
  toggleBurgerMenu(): void {
    this.mobMenuVisible = !this.mobMenuVisible;
    this.mobMenuBgVisible = !this.mobMenuBgVisible;
  }
    
  ngOnInit(){
    this.registrateState.registration.showOrHideList();
  }
    
  setAndUpdateSavedTutorsCount() {
    this.likeMessageCounter.lessonCounter.getSavedTutors().subscribe(savedItems => {
      this.likeMessageCounter.lessonCounter.savedTeachersCount.set(savedItems.items.length);
    })
    effect(() => {
      this.savedTeachersCount = this.likeMessageCounter.lessonCounter.savedTeachersCount();
    })  
  }

  // toggleSubMenu(menuItem: string) {
  //   if (this.showSubMenu === menuItem) {
  //     this.showSubMenu = '';
  //   } else {
  //     this.showSubMenu = menuItem;
  //   }
  // }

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
      this.Content_Modal.typeTutorComponent = undefined;
    } else {
      this.userState.formSwich.tutorValue$.subscribe((types) => {
        this.Content_Modal.typeTutorComponent = types
      })
      this.Content_Modal.typeComponent = undefined;
    }
  }

  logIn() {
    this.showModal();
    this.userState.formSwich.userValue$.subscribe((types) => {
      this.Content_Modal.typeComponent = types;
    });
    this.Content_Modal.typeTutorComponent = undefined;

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
