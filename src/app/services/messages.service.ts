import { Injectable } from '@angular/core';
import { Observable, Subject, catchError, map, throwError } from 'rxjs';
import { ChatSubscribeData, Conversations, IContact, MessageTabs, PageConversation } from 'src/app/interfaces/message.interfaces';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { baseURL } from 'src/environments/environment';
import { ModalsPosition } from 'src/app/constants/modals-position';
import { UserAccountSettings } from 'src/app/interfaces/user-settings.interfaces';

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

  getConversationItems(conversationId: number): Observable<PageConversation>;
  getConversationItems(conversationId: number, pageSize?: number, currentPage?: number): Observable<PageConversation>;

  getConversationItems(conversationId: number, pageSize?: number, currentPage?: number): Observable<PageConversation>{
    if(!pageSize && !currentPage){
      return this.http
        .get<PageConversation>(`${baseURL}messages/conversation-page?conversationId=${conversationId}`)
    } else {
      return this.http
        .get<PageConversation>(`${baseURL}messages/conversation-page?pageSize=${pageSize}&page=${currentPage}&conversationId=${conversationId}`)
    }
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

  archivateConversation(conversationId: number) {
    this.headers.append('Content-Type', 'application/json');
    return this.http
      .post<any>(`${baseURL}messages/archivate-conversation?conversationId=${conversationId}`,  { headers: this.headers })
  }

  unarchivateConversation(conversationId: number) {
    this.headers.append('Content-Type', 'application/json');
    return this.http
      .post<any>(`${baseURL}messages/unarchivate-conversation?conversationId=${conversationId}`,  { headers: this.headers })
  }

  markAsRead(arrayOfRead: {messagesIds: Array<number>}): Observable<unknown>{
    return this.http.post<unknown>(`${baseURL}messages/mark-read`, arrayOfRead);
  }

  private chatList$ = new Subject<ChatSubscribeData>();
  public chatValues$ = this.chatList$.asObservable();

  setChatList(currentChat: ChatSubscribeData): void {
    this.chatList$.next(currentChat);
  }

  getContacts(arrContacts: Array<any>,  idParam: MessageTabs) {
    switch (idParam) {
      case MessageTabs.AllMessages:
        return arrContacts;
      case MessageTabs.Unread:
        return arrContacts.filter((contacts) => contacts.unreadMessageCount > 0 );
      case MessageTabs.Archived:
        return arrContacts.filter((contacts) => contacts.isArchived == true);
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

  computeModalGap(windowScroll: number, parentScroll: number) {
    switch (true){
      case(windowScroll == 0 && parentScroll > 0):
        return ModalsPosition.modalTop - parentScroll;
      case (windowScroll > 0 && parentScroll == 0):
        return ModalsPosition.modalTop - windowScroll;
      case (windowScroll > 0 && parentScroll > 0): 
        return ModalsPosition.modalTop - windowScroll - parentScroll;
      default:
        return ModalsPosition.modalTop;
    }
  }

  separateMessages(pages: PageConversation, receiver: UserAccountSettings) {
    return pages.items.map(item => {
      if(item.senderId === receiver.id){
        return {...item, incoming: false}
      } else {
        return {...item, incoming: true}
      }
    })
  }

  private itemChange$ = new Subject<IContact>();
  public messageItemValue$ = this.itemChange$.asObservable();
  
  setItem(item: IContact): void {
    this.itemChange$.next(item);
  }

  private markedAsRead$ = new Subject<number>();
  public recanculateItemValue$ = this.markedAsRead$.asObservable();
  
  recanculateUnreads(item: number): void {
    this.markedAsRead$.next(item);
  }
}
