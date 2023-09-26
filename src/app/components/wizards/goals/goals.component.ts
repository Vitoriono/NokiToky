import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-goals',
  templateUrl: './goals.component.html',
  styleUrls: ['./goals.component.scss'],
})
export class GoalsComponent implements OnInit {
  constructor() {}
  ngOnInit(): void {}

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

  getGoal(goal: string) {
    console.log(goal);
  }

  getIndex(index: any) {
    this.index = index;
  }

  dropIndex() {
    this.index = undefined;
  }
}
