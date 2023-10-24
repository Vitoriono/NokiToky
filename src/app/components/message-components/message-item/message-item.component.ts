import { Component } from '@angular/core';

const fakeContacts: Array<{img: string, name: string, time: string}> = [
    {img: 'assets/images/header-avatar.png', name: 'Alisia Hernandes', time: '12:17'},
    {img: 'assets/images/message-icon.png', name: 'Angela Camindo', time: '05:50'}
  ]

@Component({
  selector: 'app-message-item',
  templateUrl: './message-item.component.html',
  styleUrls: ['./message-item.component.scss']
})
export class MessageItemComponent {
  contacts: Array<any> = fakeContacts;
  activeItem!: string;

  onSelectItem(item: any){
    this.activeItem = item;
  }
}
