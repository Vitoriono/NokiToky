export interface TeacherApiResponse {
    pageCount: number;
    pageNumber: number;
    pageSize: number;
    totalItemsCount: number;
    items: Teacher[];
}
export interface Teacher {
    id: number;
    name: string;
    slug: string;
    photo: string;
    languages: Language[];
    minPrice?: number;
}
export interface Language {
    id: number;
    name: string;
    slug: string;
    icon: string;
    price: number;
    level: string;
}