import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { baseURL } from 'src/environments/environment';
import { CurrentUser } from '../shared/models/current-user.model';
import { ICurrentUser } from '../interfaces/current-user.interface';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';

const USER_KEY = 'auth-user'

@Injectable({
  providedIn: 'root'
})
export class CurrentUserService {

  constructor(
    private http: HttpClient,
    private cookieService: CookieService,
    private router: Router
    ) { }

  getCurrentUser(): Observable<CurrentUser>{
    return this.http
      .get<CurrentUser>(`${baseURL}user/current`)
      .pipe(map(currentUser => new CurrentUser(currentUser)));
  }

  clearSession(): void{
    sessionStorage.removeItem(USER_KEY);
  }

  saveCurrentUser(user: ICurrentUser): void{
    sessionStorage.removeItem(USER_KEY);
    sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  getUserFromSession(): ICurrentUser | Object {
    const user = sessionStorage.getItem(USER_KEY);
    if(user){
      return JSON.parse(user);
    }
    return {} 
  }

  isLoggedIn() {
    const identity = sessionStorage.getItem(USER_KEY);
    if (!identity) {
      this.router.navigate(['']);
      return false;
    }
    return true;
  }
}
