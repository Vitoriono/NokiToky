import { Component } from '@angular/core';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.scss'],
})
export class MainPageComponent {
  scrollingLanguages = false;
  constructor(
    private userService: UserService,
  ) { }

  ngOnInit(){
    this.userService.checkCurentUser()
  }

  onScroll() {
    this.scrollingLanguages = true;
  }
}
