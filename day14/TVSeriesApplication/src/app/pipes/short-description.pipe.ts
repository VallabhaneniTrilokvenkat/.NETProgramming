import { Pipe, PipeTransform } from '@angular/core';
@Pipe({ name: 'shortDescription', standalone: true })
export class ShortDescriptionPipe implements PipeTransform {
  transform(description: string | null | undefined, maxLength = 140): string {
    const clean = (description ?? '').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').trim();
    if (!clean) return 'No description available.';
    return clean.length > maxLength ? `${clean.slice(0, Math.max(0, maxLength)).trimEnd()}...` : clean;
  }
}
