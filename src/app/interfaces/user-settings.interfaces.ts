import { ILanguage } from './auth.interfaces';

export interface UserAccountSettings {
    id: number;
	userName: string;
    firstName: string;
    lastName: string;
    email: string;
    timeZoneId: string;
    avatar : null | string;
    preferredLanguage: string;
    logins: Array<string>;
    interestIds: Array<number>;
    languages: Array<ILanguage>;
}
export interface UserTimezone {
    id: number;
    name: string;
}
export interface UserLanguage {
    id: number;
    name: string;
}
export interface UserPhoneCode {
    id: number;
    phonePrefix: string;
    countryFlag: string;
}
export interface UserTransaction {
    transactionID: string;
    time: Date;
    description: string;
    packageID: number;
    teacherName: string;
    amount: number;
    status: string;
}