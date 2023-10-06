export enum LanguageLevel {
  A1 = 'A1',
  A2 = 'A2',
  B1 = 'B1',
  B2 = 'B2',
  C1 = 'C1',
  C2 = 'C2',
  Native = 'Native'
}


export interface LanguageInfo {
  name: string;
  level: LanguageLevel;
  cssClassNames: string;
}


export interface lessonsPricesInfo {
  lessonName: string;
  price: number;
}

export interface TeacherData {
  imageUrl: string;
  videoUrl: string;
  name: string;
  teaches: LanguageInfo[];
  talks: LanguageInfo[];
  curentLessons: string;
  description: string;
  startPrice: number;
  teacherRait: string;
  lessonsPrices: lessonsPricesInfo [];
}


