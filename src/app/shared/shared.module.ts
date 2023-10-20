import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertComponent } from './alert/alert.component';

@NgModule({
  exports: [AlertComponent],
  declarations: [],
  imports: [CommonModule, AlertComponent],
})
export class SharedModule {}
