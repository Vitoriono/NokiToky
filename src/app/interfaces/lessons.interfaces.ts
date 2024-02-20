export interface LessonItem {
    name: string;
    date: Date;
    time: string;
    photo: string;
    flagIcon: string;
}

export interface SavedTeachers {
    pageCount: number,
    pageNumber: number,
    pageSize: number,
    totalItemsCount: number,
    items: Array<SavedTeachersItem> 
}

export interface SavedTeachersItem {
    id: number,
    fullName: string,
    photo: string
}