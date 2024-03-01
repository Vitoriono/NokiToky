import { Injectable, Injector } from '@angular/core';
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest, HTTP_INTERCEPTORS } from '@angular/common/http';
import { Observable } from 'rxjs'
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';

@Injectable()
export class HttpRequestInterceptor implements HttpInterceptor {
  constructor(
    private readonly injector: Injector
  ) {
    let translateService = this.injector.get(TranslateService);
    
    translateService.onLangChange.subscribe((event: LangChangeEvent) => {
        
        this.currentLang = event.lang;
      }) 

  }

  currentLang: string = 'en';

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    

    req = req.clone({
      withCredentials: true,
      headers: req.headers.set('Accept-Language', this.currentLang)
    });

    return next.handle(req);
  }
}

export const httpInterceptorProviders = [
  { provide: HTTP_INTERCEPTORS, useClass: HttpRequestInterceptor, multi: true },
];