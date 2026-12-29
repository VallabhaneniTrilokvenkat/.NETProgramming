import { Pipe, PipeTransform } from '@angular/core';
@Pipe({ name: 'movieDuration', standalone: true, pure: true })
export class MovieDurationPipe implements PipeTransform {
  transform(minutes: number): string { const hrs = Math.floor(minutes / 60); const mins = minutes % 60; return hrs ? `${hrs} hrs ${mins} mins` : `${mins} mins`; }
}
