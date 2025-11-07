import { Routes } from '@angular/router';
import { UserForm } from './user-form/user-form';
import { ProtectedComponent } from './protected/protected';
import { AuthGuard } from './guards/auth-guard'; // ✅ corrected path & name
import { UnauthorizedComponent } from './unauthorized/unauthorized';
import { LoginComponent } from './login/login';

export const routes: Routes = [
  // Default redirect to login
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Public login route
  { path: 'login', component: LoginComponent },

  // Protected user form route
  { path: 'user-form', component: UserForm, canActivate: [AuthGuard] },

  // Protected test page
  { path: 'protected', component: ProtectedComponent, canActivate: [AuthGuard] },

  // Unauthorized fallback
  { path: 'unauthorized', component: UnauthorizedComponent },

  // Wildcard fallback
  { path: '**', redirectTo: 'login' }
];
