import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[painted]',
})
export class PaintedDirective {
  constructor(private ref: ElementRef, private renderer: Renderer2) {}

  @HostListener('click') onClick() {
    this.renderer.addClass(this.ref.nativeElement, 'paint');
  }
}
