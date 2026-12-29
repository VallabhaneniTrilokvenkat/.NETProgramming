import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Show } from '../../models/show.model';
import { ShowService } from '../../services/show.service';
import { RatingStatusPipe } from '../../pipes/rating-status.pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe';
import { GenreFormatPipe } from '../../pipes/genre-format.pipe';
import { ShowStatusPipe } from '../../pipes/show-status.pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description.pipe';
@Component({ selector: 'app-show-details', standalone: true, imports: [DatePipe, RouterLink, RatingStatusPipe, RuntimeFormatPipe, GenreFormatPipe, ShowStatusPipe, ShortDescriptionPipe], templateUrl: './show-details.html', styleUrl: './show-details.css' })
export class ShowDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute); private readonly service = inject(ShowService);
  show?: Show; loading = true; error = '';
  ngOnInit(): void { const id = Number(this.route.snapshot.paramMap.get('id')); this.service.getShowById(id).subscribe({ next: show => { this.show = show; this.loading = false; }, error: () => { this.error = 'We couldn’t load this show. It may have been removed.'; this.loading = false; } }); }
}
