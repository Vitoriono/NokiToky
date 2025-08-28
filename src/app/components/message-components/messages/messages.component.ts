import { Component, HostListener } from '@angular/core';
import { MessagesService } from 'src/app/services/messages.service';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import * as signalR from '@microsoft/signalr';
import { baseURL } from 'src/environments/environment';
import { Router } from '@angular/router';

@Component({
  selector: 'app-messages',
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.scss'],
})
export class MessagesComponent {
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

 constructor(
  private messagesService: MessagesService,
  ) {}

  async ngOnInit() {}
}
