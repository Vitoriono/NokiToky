export interface LessonItem {
    name: string;
    date: Date;
    time: string;
    photo: string;
    flagIcon: string;
}

export interface SavedTutors {
    pageCount: number,
    pageNumber: number,
    pageSize: number,
    totalItemsCount: number,
    items: Array<SavedTutorsItem> 
}

export interface SavedTutorsItem {
    id: number,
    fullName: string,
    photo: string
}