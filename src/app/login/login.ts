import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  form = new FormGroup({
    username: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required)
  });

  errorMessage = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    if (this.form.invalid) return;

    this.loading = true;
    this.errorMessage = '';

    const { username, password } = this.form.value;

    this.auth.login(username!, password!).subscribe({
      next: (res) => {
        this.loading = false;

        if (res && res.token) {
          // ✅ Use the same key name as in interceptor
          localStorage.setItem('authtoken', res.token);
          console.log('✅ Token stored:', res.token);

          // ✅ Redirect to user form after successful login
          this.router.navigate(['/user-form']);
        } else {
          this.errorMessage = 'Invalid login response from server.';
        }
      },
      error: (err) => {
        this.loading = false;
        console.error('❌ Login failed:', err);
        this.errorMessage = 'Login failed. Please check your credentials.';
      }
    });
  }
}
