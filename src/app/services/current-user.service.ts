import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { baseURL } from 'src/environments/environment';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { ICurrentUser } from '../interfaces/current-user.interface';


@Injectable({
  providedIn: 'root'
})
export class CurrentUserService {

  constructor(
    private http: HttpClient,
    private router: Router,
    private cookieService: CookieService
    ) { }

  getCurrentUser(): Observable<ICurrentUser>{
    return this.http
      .get<ICurrentUser>(`${baseURL}user/current`)
  }
  
  isLoggedIn() {
    const identity = this.cookieService.get('Identity');
    if (!identity) {
      this.router.navigate(['']);
      return false;
    }
    return true;
  }
}
