import { ILanguage } from '../../interfaces/auth.interfaces';
import { ICurrentUser } from '../../interfaces/current-user.interface';

export class CurrentUser {
	readonly id: number;
	readonly userName: string;
  readonly fullName: string;
  readonly email: string;
  readonly avatar : null | string;
  readonly preferredLanguage: string;
  readonly logins: Array<string>;
  readonly interestIds: Array<number>;
  readonly languages: Array<ILanguage>;

	constructor(userData: ICurrentUser){
		this.id = userData.id;
		this.userName = userData.userName; 
  	this.fullName = userData.fullName;
  	this.email = userData.email;
  	this.avatar = userData.avatar;
  	this.preferredLanguage = userData.preferredLanguage;
  	this.logins = userData.logins;
  	this.interestIds = userData.interestIds;
  	this.languages = userData.languages;
	}
}

