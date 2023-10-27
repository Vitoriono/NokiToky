import { Component } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { switchMap } from 'rxjs';
import {
  IMockContacts,
  MessagesService,
} from 'src/app/services/messages.service';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-message-item',
  templateUrl: './message-item.component.html',
  styleUrls: ['./message-item.component.scss'],
})
export class MessageItemComponent {
  constructor(
    private messageService: MessagesService,
    private activatedRoute: ActivatedRoute
  ) {}

  contacts!: Array<IMockContacts>;
  activeItem!: IMockContacts;
  modalState!: Modal;
  param!: string | null;
  archived!: boolean;
  modalX?: number;
  modalY?: number;

  onSelectItem(item: IMockContacts) {
    this.activeItem = item;
  }

  ngOnInit() {
    this.activatedRoute.paramMap
      .pipe(
        switchMap((params: ParamMap) => {
          this.param = params.get('id-message');
          return this.messageService.getContacts(params.get('id-message'));
        })
      )
      .subscribe((data) => (this.contacts = data));
  }

  positionModal(index: number) {
    const element: HTMLElement | null = document.getElementById(
      index.toString()
    );
    this.modalY = element?.offsetTop! + 25;

    if (this.param === 'all-message') {
      this.archived = true;
      this.modalX = element?.offsetLeft! - 103;
    } else if (this.param === 'archived') {
      this.archived = false;
      this.modalX = element?.offsetLeft! - 122;
    }
  }

  invokeArchivation(index: number) {
    this.positionModal(index);
    this.modalState = this.messageService.invokeModal('message-fade');
    this.modalState.show();
  }

  addToArchive() {
    this.modalState.hide();
  }

  extractFromArchive() {
    this.modalState.hide();
  }
}
