import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';
@Directive({ selector: '[appTrendingMovie]', standalone: true })
export class TrendingMovieDirective implements OnChanges {
  @Input() appTrendingMovie = 0;
  constructor(private element: ElementRef<HTMLElement>, private renderer: Renderer2) {}
  ngOnChanges(): void {
    if (this.appTrendingMovie >= 8.5) {
      this.renderer.setStyle(this.element.nativeElement, 'border', '2px solid #e9aa4d');
      this.renderer.setStyle(this.element.nativeElement, 'box-shadow', '0 10px 32px rgba(233,170,77,.16)');
    }
  }
}
