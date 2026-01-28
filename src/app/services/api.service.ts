import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  // Generic GET
  get<T>(url: string): Observable<T> {
    return this.http.get<T>(url);
  }

  // Generic POST
  post<T>(url: string, payload: any): Observable<T> {
    return this.http.post<T>(url, payload);
  }

  // Generic PUT
  put<T>(url: string, payload: any): Observable<T> {
    return this.http.put<T>(url, payload);
  }

  // Generic DELETE
  delete<T>(url: string): Observable<T> {
    return this.http.delete<T>(url);
  }
}
