import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject, of } from 'rxjs';
import { IContact } from '../interfaces/message.interfaces';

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
  constructor() {}

  getContacts(id: string | null) {
    return of(CONTACTS.filter((contacts) => contacts.id == id));
  }

  private itemChange$ = new Subject<IContact>();
  public messageItemValue$ = this.itemChange$.asObservable();

  setItem(item: IContact): void {
    this.itemChange$.next(item);
  }
}
