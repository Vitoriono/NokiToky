export interface UserAccountSettings {
    userFirstName?: string;
    userLastName?: string;
    userCountryFlag?: string;
    userPhonePrefix?: string;
    userPhoneNumber?: string;
    userPhoneCode?: { id: number; phonePrefix: string; countryFlag: string };
    userTimezone?: { id: number; name: string };
    userLanguage?: { id: number; name: string };
    userPhoto?: string;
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