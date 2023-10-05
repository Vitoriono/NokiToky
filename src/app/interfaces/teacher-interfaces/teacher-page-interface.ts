export interface TeacherData {
    imageUrl: string;
    videoUrl: string;
    name: string;
    teaches: { name: string; level: string; className: string }[];
    talks: { name: string; level: string; className: string }[];
    curentLessons: string;
    description: string;
    startPrice: number;
    teacherRait: string;
    lessonsPrices: {lessonName: string; price: number}[];
  } 