import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  constructor() { }

  invokeModal(id: string) {
    return new window.bootstrap.Modal(
      document.getElementById(id) as HTMLElement
    );
  }
}
