import { Component, OnInit} from '@angular/core';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { Store } from '@ngrx/store';
import { selectChange } from 'src/app/reducers/change-template/change.selectors';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent implements OnInit{
  changeTemplate!: boolean;
  contentMobileBlock: boolean = false;
  isMobileScreen: boolean = false;

  constructor(private store$: Store<ChangeState>,
    private router: Router, private route: ActivatedRoute) {
    this.store$
      .select(selectChange)
      .subscribe((value) => (this.changeTemplate = value));
    }

    checkTeacherPage(){
      this.router.events.pipe(
        filter(event => event instanceof NavigationEnd)
      ).subscribe(() => {
        const currentUrl = this.router.url;
        this.checkIfMobile()
        if (currentUrl.includes('/teacher-page')) {
          this.contentMobileBlock = true;
        } else {
          this.contentMobileBlock = false;
        }
      });
    }
    


    checkIfMobile() {
      if (window.innerWidth <= 450){
      this.isMobileScreen = true;
    }
    else {
      this.isMobileScreen = false;
    }
    }

  ngOnInit(): void {
    this.checkTeacherPage()
  }
}
