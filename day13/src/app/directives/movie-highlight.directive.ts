import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';
@Directive({ selector: '[appMovieHighlight]', standalone: true })
export class MovieHighlightDirective {
  private originalColor = '';
  @Input() highlightColor = '#fff8f0';
  constructor(private element: ElementRef<HTMLElement>, private renderer: Renderer2) {}
  @HostListener('mouseenter') onEnter() {
    this.originalColor = this.element.nativeElement.style.backgroundColor;
    this.renderer.setStyle(this.element.nativeElement, 'background-color', this.highlightColor);
  }
  @HostListener('mouseleave') onLeave() {
    this.renderer.setStyle(this.element.nativeElement, 'background-color', this.originalColor);
  }
}
