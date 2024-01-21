import { Injectable } from '@angular/core';
import { baseURL  } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TeacherReviewsService {
rating: number = 0;
  constructor(private http: HttpClient) { }

getRewievs(teacherId: number) {
  return this.http.get(`${baseURL}teachers/reviews?id=${teacherId}`)
}
}
