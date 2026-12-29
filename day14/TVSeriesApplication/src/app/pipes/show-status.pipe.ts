import { Pipe, PipeTransform } from '@angular/core';
@Pipe({ name: 'showStatus', standalone: true })
export class ShowStatusPipe implements PipeTransform {
  transform(status: string | null | undefined): string {
    const labels: Record<string, string> = { Running: 'Currently Airing', Ended: 'Series Completed', 'To Be Determined': 'Status Pending', 'In Development': 'Under Development' };
    return status ? labels[status] ?? status : 'Status unavailable';
  }
}
