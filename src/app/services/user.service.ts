import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable} from 'rxjs';
import { baseURL } from 'src/environments/environment';
import { 
  UserAccountSettings, 
  UserCurrentUpdateEmail, 
  UserCurrentUpdateAccount, 
  UserCurrentChangeAvatar, 
  LanguageData,
  NewPassword,
  TimezoneData
} from 'src/app/interfaces/user-settings.interfaces';
import { ChangeTurnOnAction } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { Store } from '@ngrx/store';
import { catchError } from 'rxjs/operators';
import { EMPTY } from 'rxjs';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';

const USER_KEY = 'auth-user';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(
    private alertService: AlertService,
    private http: HttpClient,
    private store$: Store<ChangeState>,
    ) { }

  alertTypes = AlertType;

  checkCurentUser(){
      const storedData = sessionStorage.getItem(USER_KEY);
  
      if (storedData) {
        this.store$.dispatch(new ChangeTurnOnAction());
      }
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
      return false;
    }
      return true;
  }

  getCurrentUserSettings(): Observable<UserAccountSettings>{
    return this.http
      .get<UserAccountSettings>(`${baseURL}user/current`).pipe(
        catchError(error => {
          console.error('Error fetching user settings:', error);
          this.alertService.setAlert({
            type: this.alertTypes.danger,
            text: error.message,
          });
          return EMPTY; 
        })
      )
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

  getBalanceCurrentUser(): Observable<number>{
    return this.http.get<number>(`${baseURL}user-balance`);
  }

  getUserTimezones(): Observable<TimezoneData[]>{
    return this.http.get<TimezoneData[]>(`${baseURL}timezones/all`)
  }

  getUserLanguages(): Observable<LanguageData[]>{
    return this.http.get<LanguageData[]>(`${baseURL}languages/all`)
  }

  getUserTransactions() {
    return [
      { 
        transactionID: 'C1125643575474623',
        time: new Date("2023-04-07"),
        description: 'SETTINGS.LINES_TABLES.PACKAGE',
        packageID: 123265142,
        teacherName: 'Angela Camindo',
        amount: 70,
        status: 'SETTINGS.LINES_TABLES.COMPLETED'
      },
      { 
        transactionID: 'C1125643575474654',
        time: new Date("2023-04-07"),
        description: 'SETTINGS.LINES_TABLES.PACKAGE',
        packageID: 123265143,
        teacherName: 'Cristina Novak',
        amount: 70,
        status: 'SETTINGS.LINES_TABLES.COMPLETED'
      }
    ]
  }

  changePassword(pass: NewPassword): Observable<unknown>{
    return this.http.post(`${baseURL}user/change-password`, pass, {});
  }
}
