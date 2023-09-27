export interface IAuth {
  email: string;
  password: string;
}

export interface IRegistration {
  name: string;
  email: string;
  password: string;
}

export interface IAdditional {
  language: string;
  level: string;
  goal: string;
  interests: Array<string>;
}

export interface IUserRegist {
  registration: IRegistration;
  additional: IAdditional;
}
