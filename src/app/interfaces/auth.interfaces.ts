export interface IAuth {
  email: string;
  password: string;
}

export interface IRegistration {
  name: string;
  email: string;
  password: string;
  language: string;
  level: string;
  goal: string;
  interests: Array<string>;
}
