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
  languageId: number;
  languageLevel: string;
  purpose: string;
  interestIds: Array<number>;
}

export interface ITokenResponse {
  token: string;
  type: string;
  // another payload of user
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
