export interface UserAccountSettings {
    userFirstName?: string;
    userLastName?: string;
    userCountryFlag?: string;
    userPhonePrefix?: string;
    userPhoneNumber?: string;
    userPhoneCode: object;
    userTimezone?: string;
    userLanguage?: string;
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