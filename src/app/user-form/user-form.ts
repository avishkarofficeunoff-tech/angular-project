import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { UserService, User } from '../services/user.service';

// ✅ Angular Material imports
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';

// ✅ Router + AuthService imports
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatProgressBarModule,
  ],
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.component.scss'],
})
export class UserForm implements OnInit {
  userForm: FormGroup;
  users: User[] = [];
  loading = false;

  constructor(
    private userService: UserService,
    private authService: AuthService, // ✅ Added AuthService
    private router: Router
  ) {
    this.userForm = new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      dob: new FormControl('', Validators.required),
    });
  }

  ngOnInit(): void {
    // ✅ Optional: Check backend connection
    this.userService.testConnection().subscribe({
      next: (data) => console.log('✅ Backend connected. Data:', data),
      error: (err) => console.error('❌ Backend connection failed:', err),
    });

    this.loadUsers();
  }

  // ✅ Save user to backend
  onSubmit() {
    if (this.userForm.valid) {
      this.loading = true;
      const user: User = this.userForm.value;
      console.log('Submitting user:', user);

      this.userService.createUser(user).subscribe({
        next: (response) => {
          console.log('✅ User saved successfully:', response);
          alert('User saved successfully!');
          this.userForm.reset();
          this.loadUsers();
        },
        error: (err) => {
          console.error('❌ Failed to save user:', err);
          alert('Failed to save user.');
          this.loading = false;
        },
        complete: () => {
          this.loading = false;
        },
      });
    } else {
      alert('Please fill all required fields.');
    }
  }

  // ✅ Fetch all users from backend
  loadUsers() {
    this.loading = true;
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        console.log('✅ Users fetched:', data);
      },
      error: (err) => {
        console.error('❌ Failed to fetch users:', err);
      },
      complete: () => {
        this.loading = false;
      },
    });
  }

  // ✅ Test the interceptor manually
  testInterceptor() {
    console.log('🧪 Testing interceptor...');
    this.userService.testUnauthorized().subscribe({
      next: (res) => console.log('Response:', res),
      error: (err) => console.error('Caught by Interceptor:', err),
    });
  }

  // ✅ Go to protected route
  onLoginClick() {
    console.log('Login button clicked — navigating to protected route');
    this.router.navigate(['/protected']).catch((err) => {
      console.error('Navigation error:', err);
    });
  }

  // ✅ Logout function
  logout() {
    console.log('🚪 Logging out user...');
    this.authService.logout();
    alert('You have been logged out successfully!');
  }
}
