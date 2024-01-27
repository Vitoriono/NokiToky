import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject, catchError, of, skip, throwError } from 'rxjs';
import { ChatSubscribeData, ConversationItem, Conversations, IContact, PageConversation } from '../interfaces/message.interfaces';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { baseURL } from 'src/environments/environment';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';

const CONTACTS = [
  {
    id: 'all-message',
    img: 'assets/images/header-avatar.png',
    name: 'Alisia Hernandes',
    time: '12:17',
  },
  {
    id: 'all-message',
    img: 'assets/images/message-icon.png',
    name: 'Angela Camindo',
    time: '15:18',
  },
  {
    id: 'all-message',
    img: 'assets/images/header-avatar.png',
    name: 'Alisia Hernandes',
    time: '12:17',
  },
  {
    id: 'all-message',
    img: 'assets/images/message-icon.png',
    name: 'Angela Camindo',
    time: '15:18',
  },
  {
    id: 'all-message',
    img: 'assets/images/message-icon.png',
    name: 'Angela Camindo',
    time: '15:18',
  },

  {
    id: 'all-message',
    img: 'assets/images/header-avatar.png',
    name: 'Alisia Hernandes',
    time: '12:17',
  },
  {
    id: 'all-message',
    img: 'assets/images/message-icon.png',
    name: 'Angela Camindo',
    time: '15:18',
  },
  {
    id: 'all-message',
    img: 'assets/images/header-avatar.png',
    name: 'Alisia Hernandes',
    time: '12:17',
  },
  {
    id: 'unread',
    img: 'assets/images/header-avatar.png',
    name: 'Alisia Hernandes',
    time: '12:15',
  },
  {
    id: 'unread',
    img: 'assets/images/message-icon.png',
    name: 'Angela Camindo',
    time: '05:15',
  },
  {
    id: 'unread',
    img: 'assets/images/header-avatar.png',
    name: 'Alisia Hernandes',
    time: '12:15',
  },
  {
    id: 'unread',
    img: 'assets/images/message-icon.png',
    name: 'Angela Camindo',
    time: '05:15',
  },

  {
    id: 'archived',
    img: 'assets/images/header-avatar.png',
    name: 'Alisia Hernandes',
    time: '12:17',
  },
  {
    id: 'archived',
    img: 'assets/images/message-icon.png',
    name: 'Angela Camindo',
    time: '15:18',
  },
];

@Injectable({
  providedIn: 'root',
})
export class MessagesService {
  private connection!: HubConnection;
  public message: string[] = [];
  headers = new HttpHeaders();


  constructor(
    private http: HttpClient,
    ) {}


    //Work with real API

    private validateError(error: HttpErrorResponse) {
      return throwError(() => new Error(`${error.error.errors.usersIds[0]}`))
    }
    
    getAllConversations(): Observable<Array<Conversations>>{
      return this.http
        .get<Array<Conversations>>(`${baseURL}messages/conversations`)
    }

    getConversationItems(conversationId: number): Observable<PageConversation>{
      return this.http
        .get<PageConversation>(`${baseURL}messages/conversation-page?conversationId=${conversationId}`)
    }

    getUserIdAsTeacher(teacherId: number) {
      return this.http
        .get<number>(`${baseURL}teachers/userid?id=${teacherId}`)
    }

    createConversaion(userId: number): Observable<any> {
      this.headers.append('Content-Type', 'application/json');
      return this.http
        .post<any>(`${baseURL}messages/create-conversation?secondUserId=${userId}`,  { headers: this.headers })
        .pipe(catchError(this.validateError));
    }

    private chatList$ = new Subject<ChatSubscribeData>();
    public chatValues$ = this.chatList$.asObservable();
  
    setChatList(currentChat: ChatSubscribeData): void {
      this.chatList$.next(currentChat);
    }
  
    //Work with real API

      
  getContacts(myArr: Array<any>, id: string | null) {
    return of(myArr.filter((contacts) => contacts.id == id));
  }
  
  // getContacts(id: string | null) {
  //   return of(CONTACTS.filter((contacts) => contacts.id == id));
  // }

  
  
  private itemChange$ = new Subject<IContact>();
  public messageItemValue$ = this.itemChange$.asObservable();
  
  setItem(item: IContact): void {
    this.itemChange$.next(item);
  }
}
