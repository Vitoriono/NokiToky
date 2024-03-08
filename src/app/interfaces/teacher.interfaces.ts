import { ICertificates, IEducation } from './teacher-registration.interface';

export interface TeacherApiResponse {
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  totalItemsCount: number;
  items: Teacher[];
}

export enum LanguageLevels {
  A1 = 'A1',
  A2 = 'A2',
  B1 = 'B1',
  B2 = 'B2',
  C1 = 'C1',
  C2 = 'C2',
  Native = 'Native'
}

export interface LanguageInfo {
usage: any;
  id: number;
  slug: string;
  icon: string;
  price: number;
  name: string;
  level: LanguageLevels;
  cssClassNames: string;
}

export interface LessonPriceInfo {
  lessonName: string;
  price: number;
}

export interface Teacher {
  id: number;
  fullName: string;
  description: string;
  slug: string;
  photo: string;
  video: string;
  completedLessons: string;
  languages: LanguageInfo[];
  minPrice?: number;
  teacherRait: string;
  lessonsPrices: LessonPriceInfo [];
  certificates?: Array<ICertificates>;
  educations?: Array<IEducation>;
}

export interface LessonDetails {
  teacherId: number;
  languageId: number;
  scheduled: string;
  duration: string;
}

export interface TimeSlot {
  start: string;
  finish: string;
}

export interface ScheduleItem {
  date: string;
  pastDay?: boolean;
  timeSlots: TimeSlot[];
}

export enum WhenDay {
  After = 'After',
  Before = 'Before'
}


