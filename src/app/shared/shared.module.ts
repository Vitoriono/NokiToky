import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertComponent } from './alert/alert.component';
import { PaintedDirective } from './painted.directive';

@NgModule({
  exports: [AlertComponent, PaintedDirective],
  declarations: [PaintedDirective],
  imports: [CommonModule, AlertComponent],
})
export class SharedModule {}
