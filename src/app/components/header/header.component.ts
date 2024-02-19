import { Component, ContentChild, effect } from '@angular/core';
import { Store } from '@ngrx/store';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { ModalComponent } from 'src/app/pages/modal/modal.component';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { SharedService } from 'src/app/shared/services/shared.service';
import { ID_MODAL_FORMS } from 'src/app/constants/ids-modal-constants';
import { AuthService } from 'src/app/auth-module/auth.service';
import { Router } from '@angular/router';
import { selectCurrentUser } from 'src/app/reducers/change-template/change.selectors';
import { LogOutCurrentUser } from 'src/app/reducers/change-template/change.actions';
import { CurrentUserService } from 'src/app/services/current-user.service';
import { TeacherAccountSettings } from 'src/app/interfaces/teacher-settings.interfaces';
import { UserAccountSettings } from 'src/app/interfaces/user-settings.interfaces';
import { TeacherRegistrationService } from 'src/app/services/teacher-registration.service';
import { MessagesService } from 'src/app/services/messages.service';
import { LessonsService } from 'src/app/services/lessons.service';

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
    private currentUserService: CurrentUserService,
    private teacherRegistration: TeacherRegistrationService,
    private messagesService: MessagesService,
    private lessonsService: LessonsService
    ) 
    {
      this.store$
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
          this.messagesService.calculateAmountUnreads().subscribe(amount => {
            this.unreadMessages = amount;
          })
        });

      this.messagesService.recanculateItemValue$.subscribe((item) => {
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
  showSubMenu: string = '';
  accountMenuVisible: boolean = false;
  avatar: string | null | undefined;
  unreadMessages!: number;
  savedTeachersCount!: number;
    
  toggleBurgerMenu(): void {
    this.mobMenuVisible = !this.mobMenuVisible;
    this.mobMenuBgVisible = !this.mobMenuBgVisible;
  }
    
  ngOnInit(){
    this.teacherRegistration.showOrHideList();
  }
    
  setAndUpdateSavedTutorsCount() {
    this.lessonsService.getSavedTutors().subscribe(savedItems => {
      this.lessonsService.savedTeachersCount.set(savedItems.items.length);
    })
    effect(() => {
      this.savedTeachersCount = this.lessonsService.savedTeachersCount();
    })  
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

  
  ngAfterContentInit(){
    this.sharedService.contentModal = this.Content_Modal;
  }

  showTeacherDectory() {
    this.router.navigate(['/teacher-directory']);
  }

  showModal(){
    this.Content_Modal.modal = this.sharedService.invokeModal(ID_MODAL_FORMS);
    this.Content_Modal.modal.show();
  }

  becomeTeacher(){
    this.showModal();
    if(!this.currentUser){
      this.formSwichService.userValue$.subscribe((types) => {
        this.Content_Modal.typeComponent = types;
      });
      this.Content_Modal.typeTutorComponent = undefined;
    } else {
      this.formSwichService.tutorValue$.subscribe((types) => {
        this.Content_Modal.typeTutorComponent = types
      })
      this.Content_Modal.typeComponent = undefined;
    }
  }

  logIn() {
    this.showModal();
    this.formSwichService.userValue$.subscribe((types) => {
      this.Content_Modal.typeComponent = types;
    });
    this.Content_Modal.typeTutorComponent = undefined;

    this.accountMenuVisible = false;
  }

  logOut(){
    this.authService.logOut().subscribe(() => {
      this.router.navigate(['']);
      this.store$.dispatch(new LogOutCurrentUser());
      this.currentUserService.clearUser();
    });
    this.isTeacher = false;

    this.accountMenuVisible = false;
  }
}
