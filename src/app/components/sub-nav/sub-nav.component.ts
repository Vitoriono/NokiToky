import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { IContact } from 'src/app/interfaces/message.interfaces';
import { MessagesService } from 'src/app/services/messages.service';

@Component({
  selector: 'app-sub-nav',
  templateUrl: './sub-nav.component.html',
  styleUrls: ['./sub-nav.component.scss'],
})
export class SubNavComponent {
  constructor( private messagesService: MessagesService){}

  showList!: boolean;
  changeNavForMessageItem!: boolean;
  messageItem!: IContact;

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
