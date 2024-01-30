export interface StudentReview {
    userAvatar: string;
    userName: string;
    grade: number;
    created: Date | string;
    text: string;
    status: string;
    teacherId: number;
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