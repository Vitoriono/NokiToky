import { Injectable } from '@angular/core';
import { Modal } from 'bootstrap';
import { of } from 'rxjs';

export interface IMockContacts {
  id: string;
  img: string;
  name: string;
  time: string;
}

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
    id: 'unread',
    img: 'assets/images/header-avatar.png',
    name: 'Alisia Hernandes',
    time: '12:20',
  },
  {
    id: 'unread',
    img: 'assets/images/message-icon.png',
    name: 'Angela Camindo',
    time: '05:50',
  },
  {
    id: 'unread',
    img: 'assets/images/header-avatar.png',
    name: 'Alisia Hernandes',
    time: '12:20',
  },
  {
    id: 'unread',
    img: 'assets/images/message-icon.png',
    name: 'Angela Camindo',
    time: '05:50',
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

  invokeModal(id: string) {
    return new window.bootstrap.Modal(
      document.getElementById(id) as HTMLElement
    );
  }
}
