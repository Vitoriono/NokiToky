import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';
import { IContact } from 'src/app/interfaces/message.interfaces';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { selectCurrentUser } from 'src/app/reducers/change-template/change.selectors';
import { MessagesService } from 'src/app/services/messages.service';
import { SharedService } from 'src/app/shared/services/shared.service';

@Component({
  selector: 'app-sub-nav',
  templateUrl: './sub-nav.component.html',
  styleUrls: ['./sub-nav.component.scss'],
})
export class SubNavComponent {
  constructor( 
    private messagesService: MessagesService,
    private store$: Store<ChangeState>,
    private sharedService: SharedService
    ){
    this.store$
        .select(selectCurrentUser)
        .subscribe((value) => {
          this.isTeacher = value?.isTeacher;
         
        });
        
    this.sharedService.getCurrentLanguage().subscribe((event: LangChangeEvent) => {
      if(event.lang == 'ua') {
        this.containerResize = '870px';
        this.containerSize = '600px';
      } else {
        this.defaultSizeContainer();
      }
    }) 
  }

  showList!: boolean;
  changeNavForMessageItem!: boolean;
  messageItem!: IContact;
  isTeacher: boolean | undefined = false;
  currentLanguage: string = 'en';
  containerResize: string = '';
  containerSize: string = '';

  defaultSizeContainer() {
    this.containerResize = '752px';
    this.containerSize = '536px';
  }
  
  @ViewChild('subnav', { static: false }) subnav!: ElementRef | undefined;
  
  changeDOMElements(resizeWindow: number){
    if(resizeWindow <= 377){
      this.messagesService.messageItemValue$.subscribe((messageItem) => {
      this.changeNavForMessageItem = !!messageItem;
      this.messageItem = messageItem;
    });
    } 
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any){
    this.changeDOMElements(event.target.innerWidth);
  }

  ngOnInit(): void {
    this.defaultSizeContainer();
    this.changeDOMElements(window.screen.width);
  }

  getList() {
    this.showList = !this.showList;

    if (!this.showList) {
      setTimeout(() => {
        const childOfList: HTMLElement | null | undefined =
          document.querySelector('.active')?.parentElement;
        let parentOfList = this.subnav?.nativeElement;
        parentOfList.insertBefore(childOfList, parentOfList.firstChild);
      }, 280);
    }
  }
}
