import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'app-translate',
  templateUrl: './translate.component.html',
  styleUrls: ['./translate.component.scss']
})
export class TranslateComponent {
    constructor(public translate: TranslateService) {}

  showSubMenu: string = '';
  currentLanguage!: string;

  toggleSubMenu(menuItem: string) {
    if (this.showSubMenu === menuItem) {
      this.showSubMenu = '';
    } else {
      this.showSubMenu = menuItem;
    }
  }
}
