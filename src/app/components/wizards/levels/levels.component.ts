import { Component, OnDestroy, OnInit } from '@angular/core';
import { AuthService } from '../../../auth-module/auth.service';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-levels',
  templateUrl: './levels.component.html',
  styleUrls: ['./levels.component.scss'],
})
export class LevelsComponent implements OnInit, OnDestroy {
  constructor(private authService: AuthService) {}

  modal!: Modal;
  level!: string;
  index!: number | undefined;
  disabled: boolean = true;

  levelList: Array<{ img: string; item: string }> = [
    { img: 'assets/images/A1.svg', item: 'Beginner elementary' },
    { img: 'assets/images/A2.svg', item: 'Pre Intermediate' },
    { img: 'assets/images/B1.svg', item: 'Intermediate' },
    { img: 'assets/images/B2.svg', item: 'Upper Intermediate' },
    { img: 'assets/images/C1.svg', item: 'Advanced' },
    { img: 'assets/images/C2.svg', item: 'Proficient' },
  ];

  ngOnInit(): void {
    this.modal = new window.bootstrap.Modal(
      document.getElementById('levels') as HTMLElement
    );
    this.modal.show();
  }

  setLevel(level: string, index: number): void {
    this.level = level;
    this.index = index;
    this.disabled = false;
  }

  saveLevel(): void {
    localStorage.setItem('level', this.level);
  }

  ngOnDestroy() {
    this.modal.hide();
  }
}
