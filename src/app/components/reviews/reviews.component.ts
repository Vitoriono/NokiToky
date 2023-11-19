import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import SwiperCore, { Navigation, Pagination, Virtual } from 'swiper';
import { SwiperComponent } from 'swiper/angular';
import { IReview, ReviewStatus } from 'src/app/interfaces/teacher-reviews-interface';

SwiperCore.use([Navigation, Pagination, Virtual]);

const REVIEW_LIST: Array<IReview> = [
  {
    text: `Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum
							amet. A cum duis sed euismod. Vel mauris arcu magna ...`,
    grade: 4.8,
    status: ReviewStatus.Approved,
    created: '2023-11-18T14:27:30.006Z',
    userName: 'Nikola',
    userAvatar: 'assets/images/Nikola-review.png',
    teacherId: 0,
  },
  {
    text: `Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum
							amet. A cum duis sed euismod. Vel mauris arcu magna ...`,
    grade: 4.8,
    status: ReviewStatus.Approved,
    created: '2023-11-18T14:27:30.006Z',
    userName: 'Katya',
    userAvatar: 'assets/images/Katya-review.png',
    teacherId: 2,
  },
  {
    text: `Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum
							amet. A cum duis sed euismod. Vel mauris arcu magna ...`,
    grade: 4.8,
    status: ReviewStatus.Approved,
    created: '2023-11-18T14:27:30.006Z',
    userName: 'Elizabeth',
    userAvatar: 'assets/images/Elizabeth-review.png',
    teacherId: 0,
  },
  {
    text: `Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum
							amet. A cum duis sed euismod. Vel mauris arcu magna ...`,
    grade: 4.8,
    status: ReviewStatus.Approved,
    created: '2023-11-18T14:27:30.006Z',
    userName: 'Stefan',
    userAvatar: 'assets/images/Stefan-review.png',
    teacherId: 2,
  },
  {
    text: `Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum
							amet. A cum duis sed euismod. Vel mauris arcu magna ...`,
    grade: 4.8,
    status: ReviewStatus.Approved,
    created: '2023-11-18T14:27:30.006Z',
    userName: 'Nikola',
    userAvatar: 'assets/images/Nikola-review.png',
    teacherId: 0,
  },
  {
    text: `Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum
							amet. A cum duis sed euismod. Vel mauris arcu magna ...`,
    grade: 4.8,
    status: ReviewStatus.Approved,
    created: '2023-11-18T14:27:30.006Z',
    userName: 'Katya',
    userAvatar: 'assets/images/Katya-review.png',
    teacherId: 2,
  },
  {
    text: `Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum
							amet. A cum duis sed euismod. Vel mauris arcu magna ...`,
    grade: 4.8,
    status: ReviewStatus.Approved,
    created: '2023-11-18T14:27:30.006Z',
    userName: 'Elizabeth',
    userAvatar: 'assets/images/Elizabeth-review.png',
    teacherId: 0,
  },
  {
    text: `Lorem ipsum dolor sit amet consectetur. Vitae vitae ipsum velit nulla elementum
							amet. A cum duis sed euismod. Vel mauris arcu magna ...`,
    grade: 4.8,
    status: ReviewStatus.Approved,
    created: '2023-11-18T14:27:30.006Z',
    userName: 'Stefan',
    userAvatar: 'assets/images/Stefan-review.png',
    teacherId: 2,
  },
];

@Component({
  selector: 'app-reviews',
  templateUrl: './reviews.component.html',
  styleUrls: ['./reviews.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ReviewsComponent {
  constructor() {}

  reviewList = REVIEW_LIST;
  edgeOfLeft!: boolean;
  edgeOfRight!: boolean;

  @ViewChild('swiper', { static: false }) swiper?: SwiperComponent;

  disabledButton() {
    let activeIndex = this.swiper?.swiperRef.activeIndex;

    switch (activeIndex) {
      case 0:
        this.edgeOfLeft = true;
        break;
      case this.reviewList.length - 4:
        this.edgeOfRight = true;
        break;
      default:
        this.edgeOfLeft = false;
        this.edgeOfRight = false;
    }
  }

  slideNext() {
    this.swiper?.swiperRef.slideNext(400);
    this.disabledButton();
  }

  slidePrev() {
    this.swiper?.swiperRef.slidePrev(400);
    this.disabledButton();
  }
}
