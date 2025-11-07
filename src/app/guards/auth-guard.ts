import { Injectable } from '@angular/core';
import {
  CanActivate,
  Router,
  UrlTree
} from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean | UrlTree {
    if (this.authService.isLoggedIn()) {
      console.log('🟢 AuthGuard: Access granted');
      return true; // ✅ User is authenticated
    } else {
      console.warn('⚠️ Access denied — redirecting to login');
      return this.router.parseUrl('/login'); // 🚪 Redirect to login
    }
  }
}
