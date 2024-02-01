import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { baseURL } from 'src/environments/environment';
import { ITeacherRegistartion, ValiadateTeacher } from '../interfaces/teacher-registration.interface';

@Injectable({
  providedIn: 'root'
})
export class TeacherRegistrationService {
  constructor(private http: HttpClient) { }

  headers = new HttpHeaders();
  form = new FormData();

  private validateError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.error.errors.isAdult[0]}`))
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
    'tutorBeginningDatas',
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




  private handleError(error: HttpErrorResponse) {
    return throwError(() => new Error(`${error.status}, ${error.statusText}`));
  }

  public teacherRegistrate(registrate: ITeacherRegistartion): Observable<unknown> {
    this.headers.append('Content-Type', 'application/json');
    return this.http.post<ITeacherRegistartion>(`${baseURL}teacher-application/register`, registrate, {headers: this.headers})
      .pipe(catchError(this.handleError));
  }

  validateTeacherRegister(arrLanguages: any, contryId: number, adult: boolean): Observable<unknown>{
    return this.http.post<unknown>(`${baseURL}teacher-application/validate-register`, this.formatDatasForRequest(arrLanguages, contryId, adult), {headers: this.headers})
    .pipe(catchError(this.validateError));
  }
}


