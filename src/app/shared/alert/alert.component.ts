import { Component, OnDestroy, OnInit } from '@angular/core';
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
export class AlertComponent implements OnInit {
  constructor(
    private alertService: AlertService,
  ) {}
  alert?: IAlert;
  timeoutId?: number;
  typeAlert!: string;

  ngOnInit() {
    this.alertService.value$.subscribe((alert) => {
      this.alert = alert;
      this.typeAlert = alert.type;
    });
  }

  hideAlert() {
    this.alert = undefined;
  }
}
