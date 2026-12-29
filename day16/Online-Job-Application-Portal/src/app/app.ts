import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `<header class="navbar"><a class="brand" routerLink="/home"><span class="brand-mark">J</span> job<span>space</span></a><nav><a routerLink="/home" routerLinkActive="active">Home</a><a routerLink="/apply" routerLinkActive="active">Apply now</a><a routerLink="/applications" routerLinkActive="active">Applications</a></nav><a class="nav-cta" routerLink="/apply">Start an application <span>↗</span></a></header><main><router-outlet /></main><footer><span>jobspace</span> · A simple place to take your next step <span class="footer-right">Made for what’s next.</span></footer>`
})
export class App {}
