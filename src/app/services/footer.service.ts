import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FooterService {
  constructor() {}

  private contentMobileBlockSubject = new BehaviorSubject<boolean>(false);
  contentMobileBlock = this.contentMobileBlockSubject.asObservable();

  setContentMobileBlock(isMobile: boolean) {
    this.contentMobileBlockSubject.next(isMobile);
  }

  checkIfMobile() {
    if (window.screen.width <= 377){
    const isMobile = true;
    this.setContentMobileBlock(isMobile);
  }
  }

  removeFooterMobileContent() {
    const isMobile = false;
    this.setContentMobileBlock(isMobile);
}
}
