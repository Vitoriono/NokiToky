import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MessagesService } from 'src/app/services/messages.service';
import { Modal } from 'bootstrap';
import { ConversationItem, Conversations, MessageTabs, PageConversation } from 'src/app/interfaces/message.interfaces';
import { SharedService } from 'src/app/shared/services/shared.service';
import { ModalProperties } from 'src/app/constants/ids-modal-constants';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { DEFAULT_MESSAGE_COUNT, MODAL_ARCHIVE_LEFT, MODAL_UNARCHIVE_LEFT } from 'src/app/constants/message-item.constants';

@Component({
  selector: 'app-message-item',
  templateUrl: './message-item.component.html',
  styleUrls: ['./message-item.component.scss'],
})
export class MessageItemComponent {
  constructor(
    private sharedService: SharedService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private messagesService: MessagesService,
    private alertService: AlertService,
  ) {}

  contacts: Array<Conversations> | undefined = undefined;
  activeItem!: Conversations;
  modalState!: Modal;
  idModal: string = ModalProperties.idModalMessage;
  param!: MessageTabs;
  archived!: boolean;
  modalX?: number;
  modalY?: number;
  allConversation: Array<Conversations> = [];
  chatList: Array<ConversationItem> = [];
  hideArchivator!: boolean;
  alertTypes = AlertType;

  getLastPages(currentItem: Conversations, pageSize: number, currentPage: number) {
    let receiver = JSON.parse(window.sessionStorage.getItem('auth-user') || 'null');
    this.messagesService.getConversationItems(currentItem.conversationId, pageSize, currentPage)
      .subscribe(pages => {
        this.chatList = this.messagesService.separateMessages(pages, receiver);
        this.messagesService.setChatList({ chatList: this.chatList, conversationId: currentItem.conversationId, totalItems: pages.totalItemsCount});
      })
  }

  onSelectItem(item: any) {
    this.activeItem = item;
    this.messagesService.getConversationItems(item.conversationId).subscribe(pages => {
      this.getLastPages(item, DEFAULT_MESSAGE_COUNT, pages.pageCount)
    })
  }

  correctionConversation(conversations: Array<Conversations>) {
    let newConversation =  conversations.map(item => {
      if(!item.lastMessageText) 
        item.lastMessageText = '(just created conversation)'

      if(!item.icon)
        item.icon = "assets/images/alter_img.svg"
      
      if(item.isArchived && this.param == 'all-message'){
        item.icon = "assets/images/archive-chats.svg"
        item.lastMessageText = 'archived chat'
      }  

        return item;
    })
    return newConversation
  }

  getAllContacts() {
    this.activatedRoute.paramMap
      .subscribe((currentParam) => {
        this.param = (currentParam.get('id-message') as MessageTabs);

        this.messagesService.getAllConversations()
            .subscribe(conversations => {
                let newConversation = this.correctionConversation(conversations);
                this.contacts = this.messagesService.getContacts(newConversation, this.param);
                if(this.param == MessageTabs.AllMessages)
                this.onSelectItem(this.contacts[0]);
        })
    });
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
    let parentElement = document.getElementById('scroll-block'),
        clickedElement: HTMLElement | null = document.getElementById( index.toString()),
        computed = this.messagesService.computeModalGap(window?.scrollY, parentElement!.scrollTop)

    this.modalY = clickedElement?.offsetTop! + computed;

    if (this.param === MessageTabs.AllMessages) {
      this.archived = true;
      this.modalX = clickedElement?.offsetLeft! + MODAL_ARCHIVE_LEFT;
    } else if (this.param === MessageTabs.Archived) {
      this.archived = false;
      this.modalX = clickedElement?.offsetLeft! + MODAL_UNARCHIVE_LEFT;
    } 
  }

  invokeArchivation(index: number) {
    this.positionModal(index);
    this.modalState = this.sharedService.invokeModal(ModalProperties.idModalMessage);
    this.modalState.show();
  }

  addToArchive() {
    this.messagesService.archivateConversation(this.activeItem.conversationId)
      .subscribe(() => {
        this.contacts!.map(item => {
          return item.conversationId == this.activeItem.conversationId ? item.isArchived = true : '';
        })
        if(this.contacts)
        this.contacts = this.correctionConversation(this.contacts)
      })
    this.modalState.hide();
  }

  extractFromArchive() {
    this.messagesService.unarchivateConversation(this.activeItem.conversationId)
      .subscribe(() => {
        this.contacts!.forEach(item => {
          item.conversationId == this.activeItem.conversationId ? item.isArchived = false : '';
        })
        this.contacts?.splice(this.contacts!.findIndex(el => el.isArchived == false), 1);
        console.log(this.contacts);
      })
    this.modalState.hide();
  }

  findTeacher() {
    this.router.navigate(['teacher-directory']);
  }
}
