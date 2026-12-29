import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subject, catchError, debounceTime, distinctUntilChanged, finalize, of, switchMap, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Show } from '../../models/show.model';
import { ShowService } from '../../services/show.service';
import { ShowCardComponent } from '../../components/show-card/show-card';
@Component({ selector: 'app-shows', standalone: true, imports: [FormsModule, ShowCardComponent], templateUrl: './shows.html', styleUrl: './shows.css' })
export class ShowsComponent implements OnInit {
  private readonly service = inject(ShowService); private readonly destroyRef = inject(DestroyRef);
  private readonly query$ = new Subject<string>();
  shows: Show[] = []; loading = true; error = ''; search = ''; language = ''; genre = ''; rating = ''; status = '';
  ngOnInit(): void {
    this.service.getAllShows().pipe(finalize(() => this.loading = false), takeUntilDestroyed(this.destroyRef)).subscribe({ next: shows => this.shows = shows, error: () => this.error = 'We couldn’t load the shows. Please try again.' });
    this.query$.pipe(debounceTime(300), distinctUntilChanged(), tap(() => { this.loading = true; this.error = ''; }), switchMap(query => (query ? this.service.searchShows(query).pipe(switchMap(results => of(results.map(result => result.show)))) : this.service.getAllShows()).pipe(catchError(() => { this.error = 'Search is unavailable right now. Please try again.'; return of([] as Show[]); }), finalize(() => this.loading = false))), takeUntilDestroyed(this.destroyRef)).subscribe(shows => this.shows = shows);
  }
  searchChanged(value: string): void { this.query$.next(value.trim()); }
  get languages(): string[] { return [...new Set(this.shows.map(s => s.language).filter((v): v is string => !!v))].sort(); }
  get genres(): string[] { return [...new Set(this.shows.flatMap(s => s.genres ?? []))].sort(); }
  get filteredShows(): Show[] { return this.shows.filter(s => (!this.language || s.language === this.language) && (!this.genre || s.genres?.includes(this.genre)) && (!this.status || s.status === this.status) && (!this.rating || (s.rating?.average ?? 0) >= Number(this.rating))); }
  clearFilters(): void { this.language = this.genre = this.rating = this.status = ''; }
  trackShow(_: number, show: Show): number { return show.id; }
}
