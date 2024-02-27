import { Component } from '@angular/core';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { Store } from '@ngrx/store';
import { selectChange } from 'src/app/reducers/change-template/change.selectors';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  changeTemplate!: boolean;

  constructor(private store$: Store<ChangeState>) {
    this.store$
      .select(selectChange)
      .subscribe((value) => (this.changeTemplate = value));
  }

  languageList: Array<string> = [
    'FOOTER.TEACHERS.EN',  
    'FOOTER.TEACHERS.ES',  
    'FOOTER.TEACHERS.FR',   
    'FOOTER.TEACHERS.JP',
    'FOOTER.TEACHERS.DE',   
    'FOOTER.TEACHERS.CN',  
    'FOOTER.TEACHERS.IT',
    'FOOTER.TEACHERS.ALL_TEACHERS'
  ];

  learnList: Array<string> = [
    'FOOTER.LEARN.EN',  
    'FOOTER.LEARN.ES',  
    'FOOTER.LEARN.FR',   
    'FOOTER.LEARN.JP',
    'FOOTER.LEARN.DE',   
    'FOOTER.LEARN.CN',  
    'FOOTER.LEARN.IT',
    'FOOTER.LEARN.ALL_LANGUAGES'
  ]
}