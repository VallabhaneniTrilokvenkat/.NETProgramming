import { Pipe, PipeTransform } from '@angular/core';
@Pipe({ name: 'runtimeFormat', standalone: true })
export class RuntimeFormatPipe implements PipeTransform {
  transform(minutes: number | null | undefined): string {
    if (minutes == null || minutes <= 0) return 'Runtime unavailable';
    const hours = Math.floor(minutes / 60), remainder = minutes % 60;
    const hourText = hours ? `${hours} hr${hours === 1 ? '' : 's'}` : '';
    const minuteText = remainder ? `${remainder} mins` : '';
    return [hourText, minuteText].filter(Boolean).join(' ') || `${minutes} mins`;
  }
}
