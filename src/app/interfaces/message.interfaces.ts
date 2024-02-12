export interface IContact {
  id: string;
  img: string;
  name: string;
  time: string;
}

export interface IMessage {
  incoming: boolean;
  message: string;
  time: string;
}

export enum MessageTabs {
  AllMessages = 'all-message',
  Unread = 'unread',
  Archived = 'archived'
}

export interface Conversations {
  id?: string;
  conversationId: number,
  isArchived: boolean,
  icon?: string,
  receiverName: string,
  lastMessageText: string,
  lastMessageCreated?: string,
  unreadMessageCount: number
}

export interface ConversationItem {
  created: string,
  file: string | null,
  id: number,
  isRead: boolean,
  senderId: number,
  text: string,
  incoming?: boolean,
  positionTop?: number
}

export interface PageConversation {
  pageCount: number,
  pageNumber: number,
  pageSize: number,
  totalItemsCount: number,
  items: Array<ConversationItem>
}

export interface ChatSubscribeData {
  chatList: Array<ConversationItem>, 
  conversationId: number,
  totalItems: number
}










