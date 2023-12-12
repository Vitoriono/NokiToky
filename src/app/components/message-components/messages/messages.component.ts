import { Component, HostListener } from '@angular/core';
import { MessagesService } from 'src/app/services/messages.service';

@Component({
  selector: 'app-messages',
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.scss'],
})
export class MessagesComponent {
  constructor(private messagesService: MessagesService) {}

  selectedChat: boolean = true;
  selectedMessages: boolean = true;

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

  ngOnInit() {
    this.movingDOMElement(window.screen.width);
  }
}
