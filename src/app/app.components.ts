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


// import { Component } from '@angular/core';
// import { UserForm } from './user-form/user-form';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [UserForm],
//   template: `
//     <h1>Angular 20 Simple Form</h1>
//     <app-user-form></app-user-form>
//   `
// })
// export class AppComponent {}


import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {}
