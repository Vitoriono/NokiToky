import {
  Component,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { FormList } from 'src/app/auth-module/form-swich/form-list.enum';
import { FormSwichService } from 'src/app/auth-module/form-swich/form-swich.service';

@Component({
  selector: 'app-goals',
  templateUrl: './goals.component.html',
  styleUrls: ['./goals.component.scss'],
})
export class GoalsComponent implements OnInit {
  constructor(private formSwichSerfice: FormSwichService) {}

  goal!: string;
  index!: number;
  disabled: boolean = true;

  goalList: Array<{ img: string; item: string }> = [
    { img: 'assets/images/education.svg', item: 'Education and exams' },
    { img: 'assets/images/business.svg', item: 'Career and business' },
    { img: 'assets/images/life_abroad.svg', item: 'Life abroad' },
    { img: 'assets/images/entertainment.svg', item: 'Entertainment' },
    { img: 'assets/images/trip.svg', item: 'Trips' },
    { img: 'assets/images/other.svg', item: 'Other' },
  ];

  ngOnInit(): void {}

  @Output() newItemEvent = new EventEmitter();
  invokeParent() {
    this.newItemEvent.emit();
  }

  setGoal(goal: string, index: number): void {
    this.goal = goal;
    this.index = index;
    this.disabled = false;
  }

  leadToInterests(): void {
    this.formSwichSerfice.setForm(FormList.interests);
    localStorage.setItem('purpose', this.goal);
  }
}
