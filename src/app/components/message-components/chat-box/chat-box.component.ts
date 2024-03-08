import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ConversationItem } from 'src/app/interfaces/message.interfaces';
import { MessagesService } from 'src/app/services/messages.service';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { urlChat } from 'src/environments/environment';
import { Subject, Subscription, takeUntil } from 'rxjs';

@Component({
  selector: 'app-chat-box',
  templateUrl: './chat-box.component.html',
  styleUrls: ['./chat-box.component.scss'],
})
export class ChatBoxComponent {
  constructor(private messagesService: MessagesService) {
    this.connection = new HubConnectionBuilder()
    .withUrl(`${urlChat}`, {})
    .build()
  }

  form!: FormGroup;
  chatList: Array<ConversationItem> = [];
  private connection!: HubConnection;
  compareArr: Array<number> = [];
  currentConversation!: number;
  authUserId = JSON.parse(window.sessionStorage.getItem('auth-user') || 'null');
  switchContact!: Subscription;
  unreadsCount!: number;
  arrayOfUnreads: Array<ConversationItem> = [];
  showAnchor: boolean = false;
  markAsRead: Array<number> = [];
  loadOldMessages: number = 0;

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
        this.chatList.push({...message, incoming: false });
        this.moveScroll();
      } else {
        this.chatList.push({...message, incoming: true });
        this.moveScroll();
      }
    });
  }

  moveScroll() {
    let chatArea = document.querySelector('.chat-area');
    chatArea?.scrollTo({
      top: chatArea.scrollHeight,
      behavior: "smooth"
    })

    if(this.arrayOfUnreads){
      this.markAsRead = [];

      this.arrayOfUnreads.map(elem => {
        this.markAsRead.push(elem.id);
        this.arrayOfUnreads.shift();
      })
      this.unreadsCount = this.arrayOfUnreads.length;
      this.messagesService.recanculateUnreads(1);
      console.log({messagesIds: this.markAsRead});
    }
  }

  getOldMessages() {
    let receiver = JSON.parse(window.sessionStorage.getItem('auth-user') || 'null');
    this.messagesService.getConversationItems(this.currentConversation, this.loadOldMessages, 1).subscribe(chat => {
      this.chatList = this.messagesService.separateMessages(chat, receiver);
      this.loadOldMessages = 0;
    })
  }

  showAnchorBtn() {
    let visibleChatArea = document.getElementById('chat-scroll')?.offsetHeight,
        wholeChatArea = document.getElementById('chat-scroll')?.scrollHeight,
        scrollTop = Math.round(document.getElementById('chat-scroll')!.scrollTop)

    let highrDifference = wholeChatArea! - scrollTop;   
    
    visibleChatArea! < wholeChatArea! && visibleChatArea != highrDifference 
    ? this.showAnchor = true 
    : this.showAnchor = false
  }

  onScroll(event: any) {
    this.showAnchorBtn();

    let visibleChatArea = document.getElementById('chat-scroll')?.offsetHeight,
        scrollTop = Math.round(document.getElementById('chat-scroll')!.scrollTop), 
        currentPosition = scrollTop + visibleChatArea!
        
    if(this.arrayOfUnreads){
      this.arrayOfUnreads.map((elem: any) => {
          if(elem.positionTop! < currentPosition){
            console.log(elem.positionTop, currentPosition)


            this.markAsRead.push(elem.id);
            this.arrayOfUnreads.shift();

            this.unreadsCount = this.arrayOfUnreads.length;
            this.messagesService.recanculateUnreads(1);
          }
      });
    }
  }

  filterUnreadChatItem(chatList: Array<ConversationItem>){
    this.markAsRead = [];
    this.unreadsCount = 0;

    let filterUnreads =  chatList.filter(item => {
      return item.incoming && !item.isRead
    });

    this.arrayOfUnreads = filterUnreads.map(element => {
      return {... element, positionTop: document.getElementById( element.id.toString())?.offsetTop}
    })

    this.unreadsCount = filterUnreads.length;
      let chatArea = document.querySelector('.chat-area');
      chatArea?.scrollTo({
        top: this.arrayOfUnreads[0].positionTop! ,
        behavior: "instant"
      })

  }
  
  switchingContacts() {
    this.switchContact = this.messagesService.chatValues$
      .subscribe((chat) => {
    this.chatList = chat.chatList;
    this.loadOldMessages = chat.totalItems;
    this.currentConversation = chat.conversationId;
    
    this.subcribeToConnect(chat.conversationId);
    this.compareArr.push(chat.conversationId);
      
      if(this.compareArr[0] == this.compareArr[1]){
        this.compareArr.pop();
      } else if(this.compareArr.length == 2 && this.compareArr[0] !== this.compareArr[1]){
        this.unsubscribeFromConnect(this.compareArr[0]);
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
  }

  ngOnInit(): void {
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
    this.unsubscribeFromConnect(this.compareArr[0]).then(() => {
      this.switchContact.unsubscribe();
    });
  }
}


