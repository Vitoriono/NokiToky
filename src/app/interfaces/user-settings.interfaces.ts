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
    isTeacher: boolean;
}
export interface UserTimezone {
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
export interface UserCurrentUpdateEmail {
    email: string;
}
export interface UserCurrentUpdateAccount {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    deleteAvatar: boolean;
    newAvatar?: {
        fileName: string | null;
        base64Content: string | null;
    }
    timeZoneId: string;
    preferredLanguage: string;
    logins: Array<string>;
    interestIds: Array<number>;
    languages: Array<ILanguage>;
}
export interface UserCurrentChangeAvatar {
    newAvatar: {
        fileName: string;
        base64Content: string;
    }
}
export interface LanguagesAccountSettings {
    id: number;
    name: string;
    slug: string;
    icon: string;
}

export interface NewPassword {
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
  }