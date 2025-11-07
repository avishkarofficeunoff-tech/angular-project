import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
  id?: number;
  name: string;
  email: string;
  // add other form fields here
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private baseUrl = 'http://localhost:8080/users'; // your Spring Boot endpoint

  constructor(private http: HttpClient) {}

  // ✅ POST request to create a user
  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.baseUrl, user);
  }

  // ✅ GET all users
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.baseUrl);
  }

  // ✅ Test backend connection
  testConnection(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  // ✅ Test unauthorized request (for interceptor)
  testUnauthorized(): Observable<any> {
    return this.http.get('http://localhost:8080/protected'); // must return 401 from backend
  }
}
