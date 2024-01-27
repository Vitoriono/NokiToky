import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ConversationItem, IMessage, IncomingData, OutcomingData } from 'src/app/interfaces/message.interfaces';
import { MessagesService } from 'src/app/services/messages.service';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { urlChat } from 'src/environments/environment';
import { Subscription, last, skip, skipLast } from 'rxjs';

// const SENT = [
//   {
//     incoming: false,
//     message: 'Hello! I want to learn English.',
//     time: '05:50',
//   },
//   { incoming: false, message: 'Can I speak with you?', time: '05:51' },
//   { incoming: true, message: 'Hello!Yes!', time: '06:15' },
//   { incoming: false, message: 'How much?', time: '06:21' },
//   {
//     incoming: true,
//     message: `Lorem ipsum dolor sit amet consectetur. 
//               Tempor sem congue donec eleifend. 
//               Faucibus porta in tellus est enim. A massa 
//               molestie non maecenas erat. Facilisis etiam 
//               id molestie tellus.`,
//     time: '06:30',
//   },
// ];

@Component({
  selector: 'app-chat-box',
  templateUrl: './chat-box.component.html',
  styleUrls: ['./chat-box.component.scss'],
})
export class ChatBoxComponent {
  constructor(private messagesService: MessagesService) {
    // this.messagesService.chatValues$.subscribe((chatList) => {
    //   this.chatList = chatList.chatList.reverse() 
    //   console.log(this.chatList);
    // })

    this.connection = new HubConnectionBuilder()
    .withUrl(`${urlChat}`, {})
    .build()
  }

  form!: FormGroup;
  chatList: Array<ConversationItem | IncomingData | OutcomingData> = [];
  private connection!: HubConnection;
  compareArr: Array<number> = [];
  currentConversation!: number;
  authUserId = JSON.parse(window.sessionStorage.getItem('auth-user') || 'null')
  
  @ViewChild('chatinput', { static: false }) chatinput!: ElementRef | undefined;

  movingDOMElement(resizeWindow: number) {
    this.messagesService.messageItemValue$.subscribe(() => {
      if (resizeWindow <= 377 && this.chatinput) {
        const inputElement: HTMLElement | null =
          document.querySelector('.form-item');
        let anotherBlock = this.chatinput?.nativeElement;
        anotherBlock.insertBefore(inputElement, anotherBlock.firstChild);
        console.log(resizeWindow);
      }
    });
  }

  
  async subcribeToConnect(conversationId: number) {
    await this.connection.invoke('AddToGroup', conversationId);
    console.log('Subscribe to: ', conversationId)
  }

  async unsubscribeFromConnect(conversationId: number) {
    await this.connection.invoke('RemoveFromGroup', `${conversationId}`);
    console.log('Unsubscribe from', conversationId)
  }


  getCurrentTime() {
    return `${new Date().getHours()}:${new Date().getMinutes()}`
  }

  receiveMessage() {
    this.connection.on('ReceiveMessage', (message) => {
      console.log('createdMessage', message);
      
      if(this.authUserId.id === message.senderId){
        this.chatList.push({...message, incoming: false })
      } else {
        this.chatList.push({...message, incoming: true })
      }
      
    });
  }

  subs!: Subscription

  
  switchingContacts() {
    this.subs = this.messagesService.chatValues$.subscribe((chat) => {
      
      this.chatList = chat.chatList
      console.log('ChatList', chat);
      
      this.subcribeToConnect(chat.conversationId);
      this.compareArr.push(chat.conversationId);
      
      if(this.compareArr.length == 2){
        this.unsubscribeFromConnect(this.compareArr[0])
        this.compareArr.shift();
      }
    })
  }


  messageInit() {
    this.receiveMessage();
     
    try {
      this.connection.start().then(() => {
        console.log('Connected to SignalR hub');
        this.switchingContacts();
      });
    } catch (error) {
      console.error('Failed to connect to SignalR hub', error);
    }

    // this.messagesService.chatValues$.subscribe((chat) => {
      
    //   this.chatList = chat.chatList
    //   console.log(chat)
      
    //   this.subcribeToConnect(chat.conversationId);
    //   this.compareArr.push(chat.conversationId);
      
    //   if(this.compareArr.length == 2){
    //     this.unsubscribeFromConnect(this.compareArr[0])
    //     this.compareArr.shift();
    //   }
    // })
  }

  ngOnInit(): void {
    console.log('Chat-box')
    
    
    this.messageInit();
    this.getForm();
    this.movingDOMElement(window.screen.width);
  }
  
  getForm(): void {
    this.form = new FormGroup({
      text: new FormControl(null, Validators.required),
    });
  }
  
  async sendMessage(text: string) {
    await this.connection.invoke('SendMessageToGroup', this.compareArr[0], `${text}`, '');
    console.log('Sending');
  }

  onSubmit(form: FormGroup): void {
    this.sendMessage(form.value.text)
    form.reset();
  }

  ngOnDestroy() {
    this.unsubscribeFromConnect(this.compareArr[0]);
    this.subs.unsubscribe();
  }
}
