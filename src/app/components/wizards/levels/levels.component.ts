import { Component } from '@angular/core';
import { AuthService } from '../../../auth-module/auth.service';

@Component({
  selector: 'app-levels',
  templateUrl: './levels.component.html',
  styleUrls: ['./levels.component.scss'],
})
export class LevelsComponent {
  constructor(private authServ: AuthService) {}
  ngOnInit(): void {}

  index!: number | undefined;

  goals: Array<string> = [
    'Beginner elementary',
    'Pre Intermidiate',
    'Intermediate',
    'Upper Intermediate',
    'Advanced',
    'Proficient',
  ];

  images: Array<string> = [
    'assets/images/Frame 158.svg',
    'assets/images/Frame 159.svg',
    'assets/images/Frame 160.svg',
    'assets/images/Frame 161.svg',
    'assets/images/Frame 162.svg',
    'assets/images/Frame 163.svg',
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
