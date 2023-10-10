import { Component, OnDestroy, OnInit, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IAlert } from './interfaces/alert.interface';
import { AlertService } from './services/alert.service';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.scss'],
})
export class AlertComponent implements OnInit, OnDestroy {
  constructor(
    private alertService: AlertService,
    private renderer: Renderer2
  ) {}
  alert?: IAlert;
  timeoutId?: number;
  typeAlert!: string;

  ngOnInit() {
    this.alertService.getAlert().subscribe((alert) => {
      this.alert = alert;
      this.typeAlert = alert.type;
      this.resetTimer();
    });
  }

  resetTimer(): void {
    if (this.timeoutId) {
      window.clearTimeout(this.timeoutId);
    }
    this.timeoutId = window.setTimeout(() => {
      this.alert = undefined;
    }, 2700);
  }

  ngOnDestroy() {}
}
