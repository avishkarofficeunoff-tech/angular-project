// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.scss',
// })
// export class App {
//   protected readonly title = signal('Task');
// }


import { Component } from '@angular/core';
import { UserFormComponent } from './user-form/user-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserFormComponent],
  template: `
    <h1>Angular 20 Simple Form</h1>
    <app-user-form></app-user-form>
  `
})
export class AppComponent {}
