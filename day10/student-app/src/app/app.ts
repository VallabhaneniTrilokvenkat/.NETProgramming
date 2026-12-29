import { Component } from '@angular/core';

import { Header } from './header/header';
import { Home } from './home/home';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Home, Footer],
  template: `
    <app-header></app-header>
    <app-home></app-home>
    <app-footer></app-footer>
  `,
  styleUrl: './app.css'
})
export class App {

}
