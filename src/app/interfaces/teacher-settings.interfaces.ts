import { IFileUpload } from "./teacher-registration.interface"

export interface TeacherAccountSettings {
	id: number,
	firstName: string,
	lastName: string,
	description: string,
	photo: string,
	video: string,
	countryId: number,
	isApproved: boolean,
	languages: Array<TeacherAccountLanguages>,
	certificates: Array<TeacherAccountCertificates>,
	educations: Array<TeacherAccountEducation>,
	schedule: Array<TeacherAccountShedule>
}

export interface TeacherAccountLanguages {
	id: number,
	name: string,
	slug: string,
	icon: string,
	price: number,
	level: string,
	usage: string
}

export interface TeacherAccountCertificates {
	id?: number,
	name: string,
	description: string,
	authority: string,
	start: string,
	finish: string,
	certificateFile?: {fileName: string, base64Content: string}
}

export interface TeacherAccountEducation {
	id: string,
	university: string,
	degree: string,
	specialty: string,
	start: string,
	finish: string
}

export interface TeacherAccountShedule {
	id: string,
	dayOfWeek: string,
	time: { start: string, finish: string }
}

export interface UpdateTeacherLanguage {
    languageId: number;
    level: string;
	usage: string;
	price: number;
}

export interface SelectedLanguage {
	languageName?: string;
    languageId: number;
    level: string;
    usage: string;
    price: number;
    icon?: string;
    touched?: boolean;
    create?: boolean;
}

export interface UpdateTeacherVideo {
	newVideo: IFileUpload
}

export interface UpdateTeacherDecription {
	description: string,
  	countryId: number
}

export interface UpdateTeacherSchedule {
	dayOfWeek: string,
	time: {start: string, finish: string}
}