import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { Movie, MovieStatus } from '../../models/movie';
import { MovieCardComponent } from '../movie-card/movie-card.component';
@Component({ selector: 'app-movies', standalone: true, imports: [CommonModule, FormsModule, MovieCardComponent], templateUrl: './movies.component.html', styleUrl: './movies.component.css' })
export class MoviesComponent {
  selectedLanguage = 'All languages';
  selectedStatus = 'All statuses';
  selectedMovie: Movie | null = null;
  bookingMessage = '';
  readonly languages = ['All languages', 'English', 'Hindi', 'Tamil', 'Japanese', 'Korean'];
  readonly statuses: Array<'All statuses' | MovieStatus> = ['All statuses', 'Now Showing', 'Coming Soon', 'Housefull'];
  readonly showTimings = ['12:30', '3:45', '7:00', '9:30'];
  movies: Movie[] = [
    { id: 1, name: 'The Last Light', poster: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=900&q=80', language: 'English', genre: 'Drama · Mystery', description: 'A lighthouse keeper returns to the island where he grew up and discovers that the brightest memories can cast the longest shadows.', releaseDate: '2026-11-20', duration: 128, ticketPrice: 320, discountPercentage: 15, rating: 8.8, availableSeats: 18, totalSeats: 60, status: 'Now Showing', accent: '#526a76' },
    { id: 2, name: 'Monsoon Letters', poster: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=80', language: 'Hindi', genre: 'Romance · Drama', description: 'Two strangers find a box of undelivered letters during the monsoon and set out to reunite the people behind each handwritten story.', releaseDate: '2026-12-05', duration: 142, ticketPrice: 280, discountPercentage: 10, rating: 8.2, availableSeats: 7, totalSeats: 60, status: 'Now Showing', accent: '#7d5961' },
    { id: 3, name: 'Paper Kingdom', poster: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80', language: 'English', genre: 'Adventure · Family', description: 'A curious young mapmaker and her grandfather follow a hand-drawn atlas through a world hidden inside the pages of an old book.', releaseDate: '2027-01-14', duration: 116, ticketPrice: 300, discountPercentage: 0, rating: 7.9, availableSeats: 40, totalSeats: 60, status: 'Coming Soon', accent: '#6b805e' },
    { id: 4, name: 'Blue Hour', poster: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80', language: 'Japanese', genre: 'Sci-Fi · Thriller', description: 'In a city where everyone can borrow a memory, one archivist discovers a day that belongs to no one and could change the future.', releaseDate: '2026-10-30', duration: 134, ticketPrice: 350, discountPercentage: 20, rating: 9.1, availableSeats: 0, totalSeats: 60, status: 'Housefull', accent: '#455a84' },
    { id: 5, name: 'City of Kites', poster: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80', language: 'Tamil', genre: 'Comedy · Slice of Life', description: 'A neighbourhood rooftop competition brings together four families, a retired pilot, and the kite maker who has been keeping a secret for years.', releaseDate: '2026-12-12', duration: 121, ticketPrice: 240, discountPercentage: 5, rating: 7.4, availableSeats: 23, totalSeats: 60, status: 'Now Showing', accent: '#b67950' },
    { id: 6, name: 'The Quiet Current', poster: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80', language: 'Korean', genre: 'Thriller · Mystery', description: 'A marine biologist on a remote research vessel hears a signal beneath the waves that matches a recording her missing brother left behind.', releaseDate: '2027-02-06', duration: 109, ticketPrice: 330, discountPercentage: 12, rating: 8.6, availableSeats: 32, totalSeats: 60, status: 'Coming Soon', accent: '#3d7374' },
    { id: 7, name: 'Sunday, Somewhere', poster: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80', language: 'Hindi', genre: 'Comedy · Romance', description: 'After taking the wrong train, an ambitious chef spends one unexpected Sunday exploring small-town cafés with a local radio host.', releaseDate: '2026-09-18', duration: 103, ticketPrice: 260, discountPercentage: 0, rating: 6.8, availableSeats: 0, totalSeats: 60, status: 'Housefull', accent: '#ad7651' },
    { id: 8, name: 'Orbit & Oak', poster: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=80', language: 'English', genre: 'Sci-Fi · Adventure', description: 'A botanist joins the first deep-space garden mission and learns that tending a living ecosystem may be the key to bringing a crew home.', releaseDate: '2027-03-19', duration: 151, ticketPrice: 380, discountPercentage: 18, rating: 8.9, availableSeats: 51, totalSeats: 60, status: 'Coming Soon', accent: '#566a5e' }
  ];
  get filteredMovies(): Movie[] { return this.movies.filter(movie => (this.selectedLanguage === 'All languages' || movie.language === this.selectedLanguage) && (this.selectedStatus === 'All statuses' || movie.status === this.selectedStatus)); }
  bookMovie(id: number): void {
    const movie = this.movies.find(item => item.id === id);
    if (!movie || movie.availableSeats < 1 || movie.status !== 'Now Showing') return;
    movie.availableSeats--;
    this.bookingMessage = `One seat reserved for ${movie.name}. ${movie.availableSeats} ${movie.availableSeats === 1 ? 'seat' : 'seats'} left.`;
    if (movie.availableSeats === 0) movie.status = 'Housefull';
    this.selectedMovie = movie;
  }
  clearFilters(): void { this.selectedLanguage = 'All languages'; this.selectedStatus = 'All statuses'; }
}

