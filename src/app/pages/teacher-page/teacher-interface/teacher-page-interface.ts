export interface TeacherData {
    imageUrl: string;
    name: string;
    teaches: { name: string; level: string; className: string }[];
    talking: { name: string; level: string; className: string }[];
    curentLessons: string;
    description: string;
  }