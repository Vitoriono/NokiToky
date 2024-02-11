import { Component, HostListener } from '@angular/core';
import { MessagesService } from 'src/app/services/messages.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-messages',
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.scss'],
})
export class MessagesComponent {
  selectedChat: boolean = true;
  selectedMessages: boolean = true;
  switchContact!: Subscription;
  amountCount: number = 0;

  movingDOMElement(resizeWindow: number) {
    if (resizeWindow <= 377) {
      this.selectedChat = false;
      this.messagesService.messageItemValue$.subscribe((messageItem) => {
        (this.selectedChat = !!messageItem), (this.selectedMessages = false);
      });
    } else if (resizeWindow > 377) {
      this.selectedChat = true;
      this.selectedMessages = true;
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.movingDOMElement(event.target.innerWidth);
  }

 constructor(
  private messagesService: MessagesService,
  ) { 
    this.switchContact = this.messagesService.recanculateItemValue$.subscribe((item) => {
      this.amountCount  = this.amountCount - item;
    })
  }

  ngOnInit() {
    this.messagesService.calculateAmountUnreads().subscribe(amount => {
      this.amountCount = amount;
    });
  }
}
