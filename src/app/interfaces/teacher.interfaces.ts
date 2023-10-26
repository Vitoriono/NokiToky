export interface TeacherApiResponse {
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  totalItemsCount: number;
  items: TeacherDataMain[];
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

export interface TeacherData {
  id: number;
  slug: string;
  photo: string;
  videoUrl: string;
  name: string;
  teaches: LanguageInfo[];
  talks: LanguageInfo[];
  curentLessons: string;
  description: string;
  minPrice?: number;
  teacherRait: string;
  lessonsPrices: LessonPriceInfo [];
}


export interface TeacherDataMain {
  id: number;
  name: string;
  slug: string;
  photo: string;
  languages: LanguageInfo[];
  minPrice?: number;
}

