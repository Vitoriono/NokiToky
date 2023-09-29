import { Component } from '@angular/core';
import { AuthService } from '../../../auth-module/auth.service';

@Component({
  selector: 'app-levels',
  templateUrl: './levels.component.html',
  styleUrls: ['./levels.component.scss'],
})
export class LevelsComponent {
  constructor(private authService: AuthService) {}
  ngOnInit(): void {}

  level!: string;
  activeItem!: string;
  index!: number | undefined;
  preview!: number;
  disabled: boolean = true;

  levels: Array<string> = [
    'Beginner elementary',
    'Pre Intermediate',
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

  getIndex(index: number): void {
    this.index = index;
  }

  dropIndex(): void {
    this.index = undefined;
  }

  getLevel(level: string, index: number): void {
    this.preview = index;
    this.activeItem = level;
    this.disabled = false;
  }

  saveLevel(): void {
    localStorage.setItem('level', this.activeItem);
  }
}
