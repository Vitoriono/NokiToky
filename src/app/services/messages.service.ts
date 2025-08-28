import { Injectable } from '@angular/core';
import { Observable, Subject, catchError, of, throwError } from 'rxjs';
import { ChatSubscribeData, Conversations, IContact, PageConversation } from '../interfaces/message.interfaces';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { baseURL } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class MessagesService {
  headers = new HttpHeaders();

  constructor(
    private http: HttpClient,
    ) {}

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
  
    getContacts(myArr: Array<any>, id: string | null) {
      return of(myArr.filter((contacts) => contacts.id == id));
    }
  
    private itemChange$ = new Subject<IContact>();
    public messageItemValue$ = this.itemChange$.asObservable();
  
    setItem(item: IContact): void {
      this.itemChange$.next(item);
    }
}
