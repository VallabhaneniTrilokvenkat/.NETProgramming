import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { MoviesComponent } from './components/movies/movies.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, MoviesComponent, FooterComponent],
  template: '<app-header></app-header><main><app-movies></app-movies></main><app-footer></app-footer>',
  styleUrl: './app.css'
})
export class App {}
