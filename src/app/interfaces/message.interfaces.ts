// Need to remove, when will be interfaces for API.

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

// Real API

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
  id: number,
  senderId: number,
  text: string,
  file: string | null,
  created: string,
  isRead: boolean,
  incoming: boolean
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
  conversationId: number
}

export interface IncomingData {
  created: string
  file: null | string
  id: number
  isRead: boolean 
  senderId: number
  text: string,
  incoming: boolean
}

export interface OutcomingData{
  created?: string
  text: string,
  incoming: false
}








