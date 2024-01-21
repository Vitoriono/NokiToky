import { Levels } from './auth.interfaces';

export interface ValiadateTeacher {
  countryId: number;
  languages: Array<ITeacherLanguage> | undefined;
  isAdult: boolean;
}

export interface ITeacherRegistartion {
  firstName: string;
  lastName: string;
  countryId: number;
  languages: Array<ITeacherLanguage>;
  isAdult: boolean;
  photo: IFileUpload;
  certificates?: Array<ICertificates> ;
  educations?: Array<IEducation> ;
  details: IDetails;
  scheduleList: IScheduleList;
  price: number;
}

export interface ITeacherLanguage {
  languageId: number;
  level: Levels;
  usage: LanguageUsage;
}

export enum LanguageUsage {
  Talks = 'Talks',
  Teaches = 'Teaches',
}

export interface ICertificates {
  name: string;
  description: string;
  authority: string;
  start: Date;
  finish: Date;
  certificateFile: IFileUpload;
}

export interface IEducation {
  university: string;
  degree: string;
  specialty: string;
  start: Date;
  finish: Date;
}

export interface IDetails {
  description: string;
  video: IFileUpload;
}

export interface IScheduleList {
  schedule: Array<{
    dayOfWeek: string;
    time: Array<{ start: string; finish: string }>;
  }>;
}

export interface IFileUpload {
  fileName: string;
  base64Content: string;
}
