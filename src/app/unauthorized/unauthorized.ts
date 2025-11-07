import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [CommonModule, MatButtonModule],
  template: `
    <div class="unauthorized-container">
      <h1>❌ Access Denied</h1>
      <p>You are not authorized to view this page.</p>
      <button mat-raised-button color="primary" (click)="goBack()">Go Back</button>
    </div>
  `,
  styles: [`
    .unauthorized-container {
      text-align: center;
      margin-top: 100px;
      font-family: Arial, sans-serif;
    }
    h1 {
      color: red;
    }
  `]
})
export class UnauthorizedComponent {
  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/']); // go back to main form
  }
}
