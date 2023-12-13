import { Component } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { switchMap } from 'rxjs';
import { MessagesService } from 'src/app/services/messages.service';
import { Modal } from 'bootstrap';
import {
  MODAL_ARCHIVE_LEFT,
  MODAL_TOP,
  MODAL_UNARCHIVE_LEFT,
} from 'src/app/constants/message-item.constants';
import { IContact } from 'src/app/interfaces/message.interfaces';
import { SharedService } from 'src/app/shared/services/shared.service';
import { ID_MODAL_MESSAGE } from 'src/app/constants/ids-modal-constants';

@Component({
  selector: 'app-message-item',
  templateUrl: './message-item.component.html',
  styleUrls: ['./message-item.component.scss'],
})
export class MessageItemComponent {
  constructor(
    private messageService: MessagesService,
    private sharedService: SharedService,
    private activatedRoute: ActivatedRoute,
    private messagesService: MessagesService
  ) {}

  contacts!: Array<IContact>;
  activeItem!: IContact;
  modalState!: Modal;
  idModal: string = ID_MODAL_MESSAGE;
  param!: string | null;
  archived!: boolean;
  modalX?: number;
  modalY?: number;

  onSelectItem(item: IContact) {
    this.activeItem = item;
    this.messagesService.setItem(item);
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
    this.modalY = element?.offsetTop! + MODAL_TOP;

    if (this.param === 'all-message') {
      this.archived = true;
      this.modalX = element?.offsetLeft! - MODAL_ARCHIVE_LEFT;
    } else if (this.param === 'archived') {
      this.archived = false;
      this.modalX = element?.offsetLeft! - MODAL_UNARCHIVE_LEFT;
    }
  }

  invokeArchivation(index: number) {
    this.positionModal(index);
    this.modalState = this.sharedService.invokeModal(ID_MODAL_MESSAGE);
    this.modalState.show();
  }

  addToArchive() {
    this.modalState.hide();
  }

  extractFromArchive() {
    this.modalState.hide();
  }
}
