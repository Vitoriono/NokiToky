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

  
  export interface IReview {
	  text: string;
    grade: number;
    status: ReviewStatus;
    created: string;
    userName: string;
    userAvatar: string;
    teacherId: number;
  }

  export enum ReviewStatus {
    New = 'New',
    Approved = 'Approved',
    Rejected = 'Rejected',
  }