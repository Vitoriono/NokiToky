import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators'; 
import { TeacherApiResponse } from 'src/app/interfaces/teacher.interfaces';
import { Teacher } from 'src/app/interfaces/teacher.interfaces';

@Injectable({
  providedIn: 'root'
})
export class TeachersService {
  private apiUrlTeacher = 'https://nokitoki.azurewebsites.net/api/teachers/page?pageSize=6&page=1';

  constructor(private http: HttpClient) { }

  getDataTeachers(): Observable<Teacher[]> {
    return this.http.get<TeacherApiResponse>(this.apiUrlTeacher).pipe(
      map(response => {
        return response.items.map(teacher => {
          const minPrice = Math.min(...teacher.languages.map(lang => lang.price));
          return { ...teacher, minPrice }
        });
      })
    );
  }
}
