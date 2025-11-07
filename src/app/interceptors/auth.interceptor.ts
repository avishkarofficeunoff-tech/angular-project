import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const token = localStorage.getItem('auth_token');

  // ✅ Skip login requests
  if (req.url.includes('/auth/login')) {
    console.log('⚪ Skipping token for login request');
    return next(req);
  }

  let authReq = req;

  if (token) {
    authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
    console.log('🟢 Token attached to request');
  } else {
    console.warn('⚠️ No token found — redirecting to login...');
    router.navigate(['/login']);
    return throwError(() => new Error('No token found'));
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      console.error('❌ Interceptor caught error:', error.status);
      if (error.status === 401 || error.status === 403) {
        localStorage.removeItem('auth_token');
        alert('Session expired or unauthorized! Please log in again.');
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};
