import { Pipe, PipeTransform } from '@angular/core';
@Pipe({ name: 'discount', standalone: true, pure: true })
export class DiscountPipe implements PipeTransform {
  transform(price: number, percentage: number): number { return Math.round(price * (1 - percentage / 100) * 100) / 100; }
}
