import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { baseURL } from 'src/environments/environment';
import { CurrentUser } from '../shared/models/current-user.model';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';


@Injectable({
  providedIn: 'root'
})
export class CurrentUserService {

  constructor(
    private http: HttpClient,
    private router: Router,
    private cookieService: CookieService
    ) { }

  getCurrentUser(): Observable<CurrentUser>{
    return this.http
      .get<CurrentUser>(`${baseURL}user/current`)
      .pipe(map(currentUser => new CurrentUser(currentUser)));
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
