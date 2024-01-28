import { Component } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { switchMap } from 'rxjs';
import { MessagesService } from 'src/app/services/messages.service';
import { Modal } from 'bootstrap';
import {
  MODAL_ARCHIVE_LEFT,
  MODAL_TOP,
  MODAL_UNARCHIVE_LEFT,
} from 'src/app/constants/message-item.constants';
import { ConversationItem, Conversations, IContact, PageConversation } from 'src/app/interfaces/message.interfaces';
import { SharedService } from 'src/app/shared/services/shared.service';
import { ID_MODAL_MESSAGE } from 'src/app/constants/ids-modal-constants';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';

@Component({
  selector: 'app-message-item',
  templateUrl: './message-item.component.html',
  styleUrls: ['./message-item.component.scss'],
})
export class MessageItemComponent {
  constructor(
    // private messageService: MessagesService,
    private sharedService: SharedService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private messagesService: MessagesService,
    private alertService: AlertService,
  ) {}

  contacts: Array<Conversations> | undefined = undefined;
  activeItem!: any;
  modalState!: Modal;
  idModal: string = ID_MODAL_MESSAGE;
  param!: string | null;
  archived!: boolean;
  modalX?: number;
  modalY?: number;
  allConversation: Array<Conversations> = [];
  chatList: Array<ConversationItem> = [];
  alertTypes = AlertType;

  onSelectItem(item: any) {
    let receiver = JSON.parse(window.sessionStorage.getItem('auth-user') || 'null');
    this.activeItem = item;
    this.messagesService.getConversationItems(item.conversationId)
      .subscribe(pages => {
        this.chatList = pages.items.map(item => {
          if(item.senderId === receiver.id){
            return {...item, incoming: false}
          } else {
            return {...item, incoming: true}
          }
        });
        this.messagesService.setChatList({chatList: this.chatList.reverse(), conversationId: item.conversationId});
      })
  }

  getAllContacts() {
    this.messagesService.getAllConversations()
      .subscribe(conversations => {

      let newConversation =  conversations.map(item => {
        if(!item.lastMessageText)
          item.lastMessageText = '(just created conversation)'

        if(!item.icon)
          item.icon = "assets/images/alter_img.svg"
          return {...item, id: 'all-message'}
      })

      this.activatedRoute.paramMap
      .pipe(
        switchMap((params: ParamMap) => {
          this.param = params.get('id-message');
          return this.messagesService.getContacts(newConversation, params.get('id-message'));
        })
      )
      .subscribe((data) => {
        this.contacts = data.reverse()
        this.onSelectItem(this.contacts[0]);
      });
    })
  }

  createConversation(){
    return <string | any>this.activatedRoute.snapshot.queryParamMap.get('connectId');
  }

  showContactsAndRedirect() {
    this.getAllContacts();
    this.router.navigate(['personal/messages/all-message']);
  }

  ngOnInit() {
    if(this.createConversation()) {
      this.messagesService.createConversaion(+this.createConversation())
        .subscribe(() => {
          this.showContactsAndRedirect();
        },
        (error) => {
          this.alertService.setAlert({
            type: this.alertTypes.danger,
            text: error.message,
          });
          this.showContactsAndRedirect();
        },
        () => {}
        )
    } else {
      this.showContactsAndRedirect();
    }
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

  findTeacher() {
    this.router.navigate(['teacher-directory']);
  }
}
