import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-goals',
  templateUrl: './goals.component.html',
  styleUrls: ['./goals.component.scss'],
})
export class GoalsComponent implements OnInit {
  constructor() {}
  ngOnInit(): void {}

  goal!: string;
  index!: number | undefined;

  goals: Array<string> = [
    'Education and exams',
    'Career and business',
    'Life abroad',
    'Entertainment',
    'Trips',
    'Other',
  ];

  images: Array<string> = [
    'assets/images/education-cap-svgrepo-com 1.svg',
    'assets/images/work-svgrepo-com 1.svg',
    'assets/images/world-2-svgrepo-com 1.svg',
    'assets/images/emoji-funny-square-svgrepo-com.svg',
    'assets/images/plane-svgrepo-com 1.svg',
    'assets/images/category-svgrepo-com.svg',
  ];

  getIndex(index: any) {
    this.index = index;
  }
  dropIndex() {
    this.index = undefined;
  }

  getGoal(goal: string) {
    this.goal = goal;
  }

  saveGoal() {
    localStorage.setItem('goal', this.goal);
  }
}
