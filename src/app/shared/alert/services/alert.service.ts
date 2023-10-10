import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { IAlert } from '../interfaces/alert.interface';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  constructor() {}

  private alert$ = new Subject<IAlert>();

  setAlert(alert: IAlert): void {
    this.alert$.next(alert);
  }

  getAlert(): Observable<IAlert> {
    return this.alert$.asObservable();
  }
}
