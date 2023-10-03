export interface IAuth {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface IRegistration {
  name: string;
  email: string;
  password: string;
  language: string;
  level: Levels;
  goal: string;
  interests: Array<string>;
}

export enum Levels {
  Beginner = 'Beginner elementary',
  PreIntermediate = 'Pre Intermediate',
  Intermediate = 'Intermediate',
  UpperIntermediate = 'Upper Intermediate',
  Advanced = 'Advanced',
  Proficient = 'Proficient',
  Native = 'Native',
}
