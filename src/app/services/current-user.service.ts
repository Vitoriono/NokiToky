import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { baseURL } from 'src/environments/environment';
import { Router } from '@angular/router';
import { ICurrentUser } from '../interfaces/current-user.interface';
import { UserAccountSettings, UserCurrentUpdateEmail, UserCurrentUpdateAccount, UserCurrentChangeAvatar } from '../interfaces/user-settings.interfaces';
import { ChangeSwitchOffAction, ChangeTurnOnAction } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { Store } from '@ngrx/store';


const USER_KEY = 'auth-user';

@Injectable({
  providedIn: 'root'
})
export class CurrentUserService {

  constructor(
    private http: HttpClient,
    private router: Router,
    private store$: Store<ChangeState>,
    ) { }

  checkCurentUser(){
      const storedData = sessionStorage.getItem('auth-user');
  
      if (storedData) {
        this.store$.dispatch(new ChangeTurnOnAction());
      }
    }

  getCurrentUser(): Observable<ICurrentUser>{
    return this.http
      .get<ICurrentUser>(`${baseURL}user/current`)
  }
  
  clearUser(): void {
    window.sessionStorage.removeItem(USER_KEY);
  }

  public saveUser(user: any): void {
    window.sessionStorage.removeItem(USER_KEY);
    window.sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  public isLoggedIn(): boolean {
    const user = window.sessionStorage.getItem(USER_KEY);
    if (!user) {
      this.router.navigate([''])
      return false;
    }
      return true;
  }

  getCurrentUserSettings(): Observable<UserAccountSettings>{
    return this.http
      .get<UserAccountSettings>(`${baseURL}user/current`)
  }

  updateCurrentUserEmail(newEmail: string): Observable<UserCurrentUpdateEmail> {
    const body = { email: newEmail };
    return this.http.put<UserCurrentUpdateEmail>(`${baseURL}user/change-email`, body)
  }

  updateCurrentUserAccount(updateData: UserCurrentUpdateAccount): Observable<UserCurrentUpdateAccount> {
    return this.http.put<UserCurrentUpdateAccount>(`${baseURL}user/update`, updateData);
  }

  changeAvatarCurrentUser(changeAvatarData: UserCurrentChangeAvatar): Observable<UserCurrentChangeAvatar> {
    return this.http.put<UserCurrentChangeAvatar>(`${baseURL}user/change-avatar`, changeAvatarData);
  }

}
