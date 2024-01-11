export interface IAuth {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface IRegistration {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  rememberMe: boolean;
  language: ILanguage;
  interestIds: Array<number>;
}

export type RegisterValidate = Omit<IRegistration, 'rememberMe' & 'language' & 'interestIds'> 

export interface ILanguage {
  languageId: number;
  level: Levels;
  purpose: string;
}

export enum Levels {
  Beginner = 'A1',
  PreIntermediate = 'A2',
  Intermediate = 'B1',
  UpperIntermediate = 'B2',
  Advanced = 'C1',
  Proficient = 'C2',
  Native = 'Native',
}


