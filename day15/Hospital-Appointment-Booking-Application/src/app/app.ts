import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark site-nav">
      <div class="container"><a class="navbar-brand fw-bold" routerLink="/home">✚ CarePoint Hospital</a>
        <div class="navbar-nav ms-auto flex-row gap-3"><a class="nav-link" routerLink="/home" routerLinkActive="active">Home</a><a class="nav-link" routerLink="/appointments" routerLinkActive="active">Appointments</a></div>
      </div>
    </nav>
    <router-outlet />
    <footer class="site-footer"><div class="container d-flex flex-wrap justify-content-between gap-2"><span>CarePoint Hospital · 24/7 care for your family</span><span>📞 +1 (555) 012-3456 · © 2026 CarePoint</span></div></footer>
  `,
})
export class App {}
