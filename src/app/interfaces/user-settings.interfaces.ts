import { ILanguage } from "./auth.interfaces";

export interface UserAccountSettings {
    id: number;
	userName: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    timeZoneId: string;
    avatar: null | string;
    preferredLanguage: string;
    logins: Array<string>;
    interestIds: Array<number>;
    languages: Array<LanguagesAccountSettings>;
    isTeacher: boolean;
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
    languages: Array<LanguagesAccountSettings>;
}
export interface UserCurrentChangeAvatar {
    newAvatar: {
        fileName: string;
        base64Content: string;
    }
}
export interface LanguageData {
    id: number;
    name: string;
    slug: string;
    icon: string;
}
export interface LanguagesAccountSettings {
    languageId: number;
    level: string;
    purpose: string;
}
export interface TimezoneData {
    id: string;
    displayName: string;
}
export interface NewPassword {
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
  }