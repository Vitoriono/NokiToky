import { Injectable } from '@angular/core';
import { IAuth, IRegistration, RegisterValidate } from 'src/app/interfaces/auth.interfaces';
import {
  HttpClient,
  HttpHeaders,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { baseURL } from 'src/environments/environment';
import { ITeacherRegistartion } from '../interfaces/teacher-registration.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) {}

  registration!: IRegistration | undefined;
  headers = new HttpHeaders();

  setRegistration(registration: IRegistration) {
    this.registration = registration;
  }

  private handleError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.status}, ${error.statusText}`));
  }

  private validateEmailError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.error.errors.email[0]}`))
  }

  private validateIsAdultError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.error.errors.isAdult[0]}`))
  }



  authenticate(auth: IAuth): Observable<unknown> {
    this.headers.append('Content-Type', 'application/json');
    return this.http
      .post<IAuth>(`${baseURL}user/login`, auth, {

        headers: this.headers,
      })
      .pipe(catchError(this.handleError));
  }

  registrate(registration: IRegistration): Observable<string> {
    this.headers.append('Content-Type', 'application/json');
    return this.http
      .post<string>(`${baseURL}user/register`, registration, {
        headers: this.headers,
      })
      .pipe(catchError(this.handleError));
  }

  passwordRecovery(pass: string): Observable<unknown> {
    return this.http
      .post<string>(`${baseURL}user/forgot-password`, pass, {
        headers: this.headers,
      })
      .pipe(catchError(this.handleError));
  }

  requestRegistration(wizards: IRegistration) {
    this.registration = { ...this.registration, ...wizards };
    return this.registrate(this.registration);
  }

  validateRegister(register: RegisterValidate): Observable<unknown>{
    return this.http.post<unknown>(`${baseURL}user/validate-register`, register)
    .pipe(catchError(this.validateEmailError));
  }


  logOut(): Observable<unknown>{
    return this.http.post(`${baseURL}user/logout`, {});
  }

  resetPassword(pass:{[key: string]: string}): Observable<unknown>{
        return this.http.post<string>(`${baseURL}user/reset-password`, pass, {});
  }

  validateToken(pass:{[key: string]: string}): Observable<unknown>{
    return this.http.post<string>(`${baseURL}user/validate-reset-token`, pass, {});
  }

  fromBlobToBase64(blob: Blob): Observable<string> {
     let reader = new FileReader();
      reader.readAsDataURL(blob);
      return new Observable<string>((subscriber: any) => {
        reader.onload = function() {
          let converted = <string>reader.result;
          subscriber.next(converted);
        }
      })
  }

  formateDate(date: string) {
    return `${date.slice(-4)}-${date.slice(2, 4)}-${date.slice(0, 2)}`;
  };

  formateDateForShow(date: string) {
    let year = date.slice(0, 4);
    let mounth =  date.slice(5, 7);
    let day = date.slice(-2);

    return `${day}${mounth}${year}`
  };


  validExistItem(addCount: number, deleteCount: number){
    return addCount === deleteCount ?
      true :
      false;
  }

  validLanguageList(languageList: any, checkLevelList: Array<string>) {
    return languageList.length === 0 || 
       languageList.length !== checkLevelList.length
      ? true
      : false;
  }

  formatDatasForRequest(arrLanguages: Array<Object>): Array<Object>;
  formatDatasForRequest(arrLanguages: Array<Object>, countryId: number, adult: boolean): Object;

  formatDatasForRequest(arrLanguages: Array<Object>, countryId?: number, adult?: boolean): Object | Array<Object> {
    if(countryId !== undefined && adult !== undefined){
      let validLanguage = structuredClone(arrLanguages);
        validLanguage.map((elem: any) => {
          delete elem.languageName;
          delete elem.icon;
        });
    
      return {
        countryId: countryId,
        isAdult: adult,
        languages: validLanguage
      }
    } else {
      arrLanguages.map((elem: any) => {
          delete elem.languageName;
          delete elem.icon;
      });
      return arrLanguages
    }
  }

  formatFilesForRequest(value: any ) {
    if(value === null) return
    
    if(Array.isArray(value)){
      value.map(elem => {
        elem.certificateFile.base64Content = elem.certificateFile.base64Content!.split(",").slice(1).join(",");
      })
      return value;
    } else {
      value.base64Content = value.base64Content!.split(",").slice(1).join(",");
      return value;
    }
  }

  formatScheduleForRequest(savedSchedule: any) {
    let schedule: Array<{ 
      dayOfWeek: string; 
      time: Array<{start: string, finish: string}> 
    }>  = [];

    savedSchedule.schedule.find((elem: any) => {
      if(elem.time.length !== 0){
        schedule.push(elem);
      }
    });
    
    return {scheduleList: { schedule }};
  }

  removeItems: Array<string> = [
    'checkLevel', 
    'savedDatas', 
    'teacherBeginningDatas',
    'languages',
    'photo',
    'certificates',
    'educations',
    'scheduleList',
    'scheduleCounter'
  ]

  removeFromLocalStorage() {
    for(let i=0; i < this.removeItems.length; i++){
      localStorage.removeItem(this.removeItems[i]);
    }
  }

  showOrHideList() {
    document.querySelectorAll('#dropdown').forEach(item => {
      document.addEventListener('click', (e) => {
        const click = e.composedPath().includes(item as any);

        if(click){
          (item as any).classList.add('invisible-block');
        } else {
          (item as any).classList.remove('invisible-block');
        }
        
        document.querySelectorAll('.showing-block').forEach(elem => {
          document.addEventListener('mousemove', (e) => {
            const hover = e.composedPath().includes(elem as any);
      
            if(hover)
              (item as any).classList.remove('invisible-block');
            })
        })
      })
    });
  }

  public teacherRegistrate(registrate: ITeacherRegistartion): Observable<unknown> {
    this.headers.append('Content-Type', 'application/json');
    return this.http.post<ITeacherRegistartion>(`${baseURL}teacher-application/register`, registrate, {headers: this.headers})
      .pipe(catchError(this.handleError));
  }

  validateTeacherRegister(arrLanguages: any, contryId: number, adult: boolean): Observable<unknown>{
    return this.http.post<unknown>(`${baseURL}teacher-application/validate-register`, this.formatDatasForRequest(arrLanguages, contryId, adult), {headers: this.headers})
    .pipe(catchError(this.validateIsAdultError));
  }
}
