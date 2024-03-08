import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { Observable } from 'rxjs';
import { IRequestCountries, IRequestInterests, IRequestLanguages } from 'src/app/interfaces/request-data.interfaces';
import { baseURL } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  constructor(
    private http: HttpClient,
    private translate: TranslateService,
    private modalService: BsModalService
    ) {}

  contentModal!: any;
  modalRefs: BsModalRef[] = [];

  invokeModal(id: string) {
    return new window.bootstrap.Modal(
      document.getElementById(id) as HTMLElement
    );
  }

  getAllInterests(): Observable<Array<IRequestInterests>>{
    return this.http
      .get<Array<IRequestInterests>>(`${baseURL}interests/all`)
  }

  getAllLanguages(): Observable<Array<IRequestLanguages>>{
    return this.http
        .get<Array<IRequestLanguages>>(`${baseURL}languages/all`)
  }

  getAllCountries(): Observable<Array<IRequestCountries>>{
    return this.http
        .get<Array<IRequestCountries>>(`${baseURL}countries/all`)
  }

  getCurrentLanguage(): Observable<LangChangeEvent> {
    return this.translate.onLangChange;
  }

  openSettingsModal(template: any, data?: any) {
    const modalRef = this.modalService.show(template);
    this.modalRefs.push(modalRef);
  }

  closeSettingsModal() {
    const modalRef = this.modalRefs.pop();
    if (modalRef) {
      modalRef.hide();
    }
  }
}
