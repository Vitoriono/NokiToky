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
  // constructor(private messagesService: MessagesService) {}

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

  private connection!: HubConnection;
  public messages: string[] = [];


constructor(
  private messagesService: MessagesService,
  private router: Router,
  ) {
    this.connection = new HubConnectionBuilder()
        .withUrl("https://nokitoki.azurewebsites.net/chat",
         { }
        )
        .build()
  }



  async ngOnInit() {
    // console.log('MESSAGE')
    // this.router.navigate(['/personal/messages/all-message' ]);

    // this.connection.on('ReceiveMessage', (message) => {
    //   console.log('createdMessage', message);
    // });

    try {
      await this.connection.start();
      console.log('Connected to SignalR hub');
    } catch (error) {
      console.error('Failed to connect to SignalR hub', error);
    }

    
    
  }
  
  
  async sendMessage() {
    await this.connection.invoke('SendMessageToGroup', 26, 'Lesson is over now!', '');
    console.log('Sending');
  }



  // ngOnInit() {
  //   this.movingDOMElement(window.screen.width);

  //   this.messagesService.createConversation()
  //     .subscribe(x => {
  //       console.log(x);
  //     })
  // }
}
