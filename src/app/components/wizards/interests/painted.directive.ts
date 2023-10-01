import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[painted]',
})
export class PaintedDirective {
  constructor(private ref: ElementRef, private renderer: Renderer2) {}

  @HostListener('click') onClick() { 
    this.renderer.setStyle( this.ref.nativeElement, 'background-color', '#323f51');
    this.renderer.setStyle(this.ref.nativeElement, 'color', 'white');
  }
}
