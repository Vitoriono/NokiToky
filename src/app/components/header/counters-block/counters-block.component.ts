import { Component, effect } from '@angular/core';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { selectCurrentUser } from 'src/app/reducers/change-template/change.selectors';
import { LessonsService } from 'src/app/services/lessons.service';
import { MessagesService } from 'src/app/services/messages.service';

@Component({
  selector: 'app-counters-block',
  templateUrl: './counters-block.component.html',
  styleUrls: ['./counters-block.component.scss']
})
export class CountersBlockComponent {
  constructor(
    private store$: Store<ChangeState>,
    private messagesService: MessagesService,
    private lessonsService: LessonsService,
  )
  {
    this.store$.select(selectCurrentUser)
      .subscribe(() => {
        this.getUnreads();
        this.setAndUpdateSavedTeachersCount();
      });
    this.recanculateUnreads();
  }
  unreadMessages!: number;
  savedTeachersCount!: number;
  
  
  getUnreads() {
    this.unreadMessages = 0;
    this.messagesService.calculateAmountUnreads().subscribe(amount => {
      this.unreadMessages = amount;
    })
  }

  recanculateUnreads() {
    this.messagesService.recanculateItemValue$.subscribe((item) => {
      this.unreadMessages  = this.unreadMessages - item;
    })
  }

  setAndUpdateSavedTeachersCount() {
    this.lessonsService.getSavedTeachers().subscribe(savedItems => {
      this.lessonsService.savedTeachersCount.set(savedItems.items.length);
    })
    effect(() => {
      this.savedTeachersCount = this.lessonsService.savedTeachersCount();
    })  
  }
}
