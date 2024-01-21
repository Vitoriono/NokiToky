// import { ILanguage } from './auth.interfaces';

// export interface CurrentTeacherLanguage {
//     id: number;
//     userName: string;
//   fullName: string;
//   email: string;
//   avatar : null | string;
//   preferredLanguage: string;
//   logins: Array<string>;
//   interestIds: Array<number>;
//   languages: Array<ILanguage>;
// }

import { ILanguage } from './auth.interfaces';

export interface ICurrentUser {
	id: number;
	userName: string;
  fullName: string;
  email: string;
  avatar : null | string;
  preferredLanguage: string;
  logins: Array<string>;
  interestIds: Array<number>;
  languages: Array<ILanguage>;
}