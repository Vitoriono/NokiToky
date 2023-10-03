import { Component, OnInit, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-goals',
  templateUrl: './goals.component.html',
  styleUrls: ['./goals.component.scss'],
})
export class GoalsComponent implements OnInit {
  constructor() {}
  ngOnInit(): void {}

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

  setGoal(goal: string, index: number): void {
    this.goal = goal;
    this.index = index;
    this.disabled = false;
  }

  saveGoal(): void {
    localStorage.setItem('goal', this.goal);
  }
}
