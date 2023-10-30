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
