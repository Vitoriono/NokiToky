import { Component, OnInit } from '@angular/core';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { Store } from '@ngrx/store';
import { selectChange } from 'src/app/reducers/change-template/change.selectors';
import { FooterService } from 'src/app/services/footer.service'; 


@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent implements OnInit {
  changeTemplate!: boolean;
  contentMobileBlock: boolean = false;

  constructor(private store$: Store<ChangeState>,
    private footerService: FooterService) {

    this.store$
      .select(selectChange)
      .subscribe((value) => (this.changeTemplate = value));
  }

  ngOnInit(): void {
    this.footerService.contentMobileBlock.subscribe(isMobile => {
      this.contentMobileBlock = isMobile;
    });
  }
}
