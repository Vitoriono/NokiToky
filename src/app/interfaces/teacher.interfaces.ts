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
export interface lessonsPricesInfo {
    lessonName: string;
    price: number;
}
export interface TeacherData {
    id: number;
    slug: string;
    videoUrl: string;
    imageUrl: string;
    name: string;
    teaches: LanguageInfo[];
    talks: LanguageInfo[];
    curentLessons: string;
    description: string;
    minPrice?: number;
    teacherRait: string;
    lessonsPrices: lessonsPricesInfo [];
}
export interface TeacherDataMain {
    id: number;
    name: string;
    slug: string;
    photo: string;
    languages: LanguageInfo[];
    minPrice?: number;
}