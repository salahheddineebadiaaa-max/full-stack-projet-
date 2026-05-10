import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <app-navbar></app-navbar>
    <main class="container py-4">
      <router-outlet></router-outlet>
    </main>
    <footer class="bg-dark text-light text-center py-3 mt-5">
      <p class="mb-0">&copy; 2026 E-Store - Mini-projet Full Stack</p>
    </footer>
  `
})
export class AppComponent { }
