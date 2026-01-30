import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private BASE_URL = 'http://localhost:5000/api';
  // private BASE_URL = 'https://jsonplaceholder.typicode.com/posts';

  constructor(private http: HttpClient) { }

  // GET API
  getData(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/`);
  }

Login(data: { email: string; password: string }): Observable<any> {
  return this.http.post(`${this.BASE_URL}/auth/login`, data);
}


  // POST Contact API
  sendContact(data: any): Observable<any> {
    return this.http.post(`${this.BASE_URL}/contact`, data);
  }
}
