import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { IAlert } from '../interfaces/alert.interface';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  constructor() {}

  private alert$ = new Subject<IAlert>();
  public value$ = this.alert$.asObservable();

  setAlert(alert: IAlert): void {
    this.alert$.next(alert);
  }
}
