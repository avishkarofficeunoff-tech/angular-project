import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-protected',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Welcome to Protected Page</h2>
    <p>If you can see this, navigation works!</p>
  `,
})
export class ProtectedComponent {}
