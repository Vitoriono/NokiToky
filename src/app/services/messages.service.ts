import { Injectable } from '@angular/core';
import { Observable, Subject, catchError, map, of, throwError } from 'rxjs';
import { ChatSubscribeData, Conversations, IContact, MessageTabs, PageConversation } from '../interfaces/message.interfaces';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { baseURL } from 'src/environments/environment';
import { ALL_MESSAGES, ARCHIVED_MESSAGES, UNREAD_MESSAGES } from '../constants/message-item.constants';

@Injectable({
  providedIn: 'root',
})
export class MessagesService {
  headers = new HttpHeaders();

  constructor( private http: HttpClient ) {}

  private validateError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.error.errors.secondUserId[0]}`))
  }
  
  getAllConversations(): Observable<Array<Conversations>>{
    return this.http
      .get<Array<Conversations>>(`${baseURL}messages/conversations`)
  }

  getConversationItems(conversationId: number): Observable<PageConversation>{
    return this.http
      .get<PageConversation>(`${baseURL}messages/conversation-page?pageSize=40&page=1&conversationId=${conversationId}`)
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

  getContacts(arrContacts: Array<any>,  idParam: MessageTabs) {
    switch (idParam) {
      case MessageTabs.AllMessages:
        return of(arrContacts);
      case MessageTabs.Unread:
        return of(arrContacts.filter((contacts) => contacts.unreadMessageCount > 0 ));
      case MessageTabs.Archived:
        return of(arrContacts.filter((contacts) => contacts.isArchived == true));
      default:
        return [];
    }
  }

  calculateAmountUnreads(){
    return this.getAllConversations().pipe(map((conversations) => {
        let unreadMessages = 0;
        for(let i=0; i < conversations.length; i++){
          unreadMessages += conversations[i].unreadMessageCount;
        }
        return unreadMessages;
      }))
  }

  private itemChange$ = new Subject<IContact>();
  public messageItemValue$ = this.itemChange$.asObservable();
  
  setItem(item: IContact): void {
    this.itemChange$.next(item);
  }
}
