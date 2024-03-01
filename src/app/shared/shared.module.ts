import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertComponent } from './alert/alert.component';
import { PaintedDirective } from 'src/app/shared/painted.directive';
import { MissingTranslationHandler, TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { HttpBackend, HttpClient } from '@angular/common/http';
import { MissingTranslationService, httpTranslateLoader } from 'src/assets/i18n/configure';

@NgModule({
  exports: [
    AlertComponent, 
    PaintedDirective, 
    TranslateModule, 
  ],
  declarations: [
    PaintedDirective, 
  ],
  imports: [
    CommonModule, 
    AlertComponent,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: httpTranslateLoader,
        deps: [HttpBackend],
      },
      missingTranslationHandler: { 
        provide: MissingTranslationHandler, 
        useClass: MissingTranslationService  
      },
      defaultLanguage: 'en',
      // useDefaultLang: true,
    }),
  ],
})
export class SharedModule {}
