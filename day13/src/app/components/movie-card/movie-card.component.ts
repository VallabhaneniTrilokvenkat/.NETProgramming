import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Movie } from '../../models/movie';
import { MovieHighlightDirective } from '../../directives/movie-highlight.directive';
import { TrendingMovieDirective } from '../../directives/trending-movie.directive';
import { DiscountPipe } from '../../pipes/discount.pipe';
import { MovieDurationPipe } from '../../pipes/movie-duration.pipe';
@Component({
 selector: 'app-movie-card', standalone: true, imports: [CommonModule, MovieHighlightDirective, TrendingMovieDirective, DiscountPipe, MovieDurationPipe],
 templateUrl: './movie-card.component.html', styleUrl: './movie-card.component.css'
})
export class MovieCardComponent {
 @Input({ required: true }) movie!: Movie;
 @Output() book = new EventEmitter<number>();
}
