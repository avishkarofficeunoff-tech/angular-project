// import { bootstrapApplication } from '@angular/platform-browser';
// import { appConfig } from './app/app.config';
// import { AppComponent } from './app/app';

// bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));

// import { bootstrapApplication } from '@angular/platform-browser';
// import { AppComponent } from './app/app.components';

// bootstrapApplication(AppComponent).catch((err) => console.error(err));

// import 'zone.js'; // ✅ Add this line FIRST

// import { bootstrapApplication } from '@angular/platform-browser';
// import { AppComponent } from './app/app.components';
// import { provideHttpClient } from '@angular/common/http';

// bootstrapApplication(AppComponent, {
//   providers: [provideHttpClient()]
// }).catch((err) => console.error(err));

import 'zone.js'; // ✅ must come first
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.components';
import { appConfig } from './app/app.config'; // ✅ import the config we already have

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));

