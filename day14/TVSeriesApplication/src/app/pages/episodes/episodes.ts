import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Episode, Show } from '../../models/show.model';
import { ShowService } from '../../services/show.service';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description.pipe';
@Component({ selector: 'app-episodes', standalone: true, imports: [DatePipe, FormsModule, RouterLink, RuntimeFormatPipe, ShortDescriptionPipe], templateUrl: './episodes.html', styleUrl: './episodes.css' })
export class EpisodesComponent implements OnInit {
  private readonly route = inject(ActivatedRoute); private readonly service = inject(ShowService);
  episodes: Episode[] = []; show?: Show; seasons: number[] = []; season = ''; loading = true; error = ''; showId = 0;
  ngOnInit(): void { this.showId = Number(this.route.snapshot.paramMap.get('id')); this.service.getEpisodesByShowId(this.showId).subscribe({ next: episodes => { this.episodes = episodes; this.seasons = [...new Set(episodes.map(e => e.season))].sort((a,b) => a-b); this.loading = false; }, error: () => { this.error = 'We couldn’t load the episodes. Please try again.'; this.loading = false; } }); this.service.getShowById(this.showId).subscribe({ next: show => this.show = show }); }
  get filteredEpisodes(): Episode[] { return this.season === '' ? this.episodes : this.episodes.filter(e => e.season === Number(this.season)); }
  imageFor(episode: Episode): string { return episode.image?.medium || this.show?.image?.medium || 'https://placehold.co/640x360/17233b/ffffff?text=Episode'; }
}
