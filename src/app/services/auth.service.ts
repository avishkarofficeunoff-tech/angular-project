import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router'; // ✅ Import Router

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/auth/login'; // ✅ Adjust port if needed

  constructor(private http: HttpClient, private router: Router) {} // ✅ Inject Router

  // ✅ Login request — receives token from backend
  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(this.apiUrl, { username, password }).pipe(
      tap((response) => {
        if (response && response.token) {
          localStorage.setItem('auth_token', response.token);
          console.log('✅ Token stored:', response.token);
        }
      })
    );
  }

  // ✅ Logout (now redirects to login)
  logout(): void {
    localStorage.removeItem('auth_token');
    alert('✅ Logged out successfully!');
    this.router.navigate(['/login']); // ✅ Redirect to login page
    console.log('🔴 Token removed and redirected to login');
  }

  // ✅ Check if logged in
  isLoggedIn(): boolean {
    const token = localStorage.getItem('auth_token');
    return !!token;
  }

  // ✅ Get token (for optional manual use)
  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }
}
