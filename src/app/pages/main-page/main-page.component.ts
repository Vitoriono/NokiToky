import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { CurrentUserService } from 'src/app/services/current-user.service';


@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.scss'],
})
export class MainPageComponent {
  scrollingLanguages = false;
  constructor(
    private currentUserService: CurrentUserService,
  ) { }

  ngOnInit(){
    this.currentUserService.checkCurentUser()
  }

  onScroll() {
    this.scrollingLanguages = true;
  }
}
