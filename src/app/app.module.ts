import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { EffectsModule } from '@ngrx/effects';
import { StoreRouterConnectingModule } from '@ngrx/router-store';
import { metaReducers, reducers } from './reducers';
import { ChangeEffects } from './reducers/change-template/change.effects';
import { SharedModule } from './shared/shared.module';
import { PagesModule } from './pages/pages.module';
import { ComponentsModule } from './components/components.module';
import { AuthModule } from './auth-module/auth.module';
import { AppComponent } from './app.component';
import { httpInterceptorProviders } from './interseptor';
import {CookieService} from 'ngx-cookie-service';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CardNumberPipe } from './pipes/card-number.pipe';
import { CardExpirationPipe } from './pipes/card-expiration.pipe';
import { MissingTranslationHandler, TranslateLoader, TranslateModule, TranslateService } from '@ngx-translate/core';
import { MissingTranslationService } from 'src/assets/i18n/configure';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

// export function httpTranslateLoader(http: HttpClient) {
//   return new TranslateHttpLoader(http);
// }

@NgModule({

  declarations: [AppComponent, CardNumberPipe, CardExpirationPipe],
  imports: [
    BrowserModule,
    AppRoutingModule,
    AuthModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    ComponentsModule,
    PagesModule,
    SharedModule,
    HttpClientModule,
    // TranslateModule.forRoot({
    //   loader: {
    //     provide: TranslateLoader,
    //     useFactory: httpTranslateLoader,
    //     deps: [HttpClient],
    //   },
      // missingTranslationHandler: { 
      //   provide: MissingTranslationHandler, 
      //   useClass: MissingTranslationService  
      // },
      // defaultLanguage: 'en',
      // useDefaultLang: true,
    // }),
    StoreModule.forRoot(reducers, {
      metaReducers,
      runtimeChecks: {
        strictStateImmutability: true,
        strictActionImmutability: true
      }
    }),
    StoreDevtoolsModule.instrument({ maxAge: 25, logOnly: !isDevMode() }),
    EffectsModule.forRoot([ChangeEffects]),
    StoreRouterConnectingModule.forRoot(),
    
  ],
  providers: [httpInterceptorProviders, BsModalService, CookieService, TranslateService],
  bootstrap: [AppComponent],
})
export class AppModule {}
