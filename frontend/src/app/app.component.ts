import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header>
      <div class="container">
        <h1>🚁 Drone Detection System</h1>
      </div>
    </header>

    <nav>
      <ul>
        <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Dashboard</a></li>
        <li><a routerLink="/detections" routerLinkActive="active">Detections</a></li>
        <li><a routerLink="/add-detection" routerLinkActive="active">Add Detection</a></li>
        <li><a routerLink="/manufacturers" routerLinkActive="active">Manufacturers</a></li>
      </ul>
    </nav>

    <main class="container">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: []
})
export class AppComponent {
  title = 'Drone Detection System';
}
