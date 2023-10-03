export interface TeacherData {
    imageUrl: string;
    videoUrl: string;
    name: string;
    teaches: { name: string; level: string; className: string }[];
    talking: { name: string; level: string; className: string }[];
    curentLessons: string;
    description: string;
    startPrice: string;
    teacherRait: string;
    lessonsPrices: {lessonName: string; price: string}[];
  } 