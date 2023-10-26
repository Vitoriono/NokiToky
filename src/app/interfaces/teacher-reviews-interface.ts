export interface StudentReview {
    imageUrl: string;
    name: string;
    raiting: number;
    date: Date | string;
    commentText: string;
  } 


  export interface StarReviewInfo {
    [index: number]: number;
  }