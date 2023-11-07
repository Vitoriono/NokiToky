import { Component, EventEmitter, Output } from '@angular/core';
import { UserFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-goals',
  templateUrl: './goals.component.html',
  styleUrls: ['./goals.component.scss'],
})
export class GoalsComponent {
  constructor(private formSwichService: FormSwichService) {}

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
    this.formSwichService.setFormUser(UserFormList.interests);
    localStorage.setItem('purpose', this.goal);
  }
}
