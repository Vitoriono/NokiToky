export interface StudentReview {
    imageUrl: string;
    name: string;
    raiting: number;
    date: string;
    commentText: string;
  } 


  export interface StarReviewInfo {
    [index: number]: number;
  }