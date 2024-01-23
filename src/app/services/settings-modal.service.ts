import { Injectable } from '@angular/core';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { UserTransaction } from 'src/app/interfaces/user-settings.interfaces';

@Injectable({
  providedIn: 'root'
})
export class SettingsModalService {

  modalRefs: BsModalRef[] = [];

  constructor(private modalService: BsModalService) { }

  openSettingsModal(template: any) {
    const modalRef = this.modalService.show(template);
    this.modalRefs.push(modalRef);
  }

  closeSettingsModal() {
    const modalRef = this.modalRefs.pop();
    if (modalRef) {
      modalRef.hide();
    }
  }

  openTransactionModal(template: any, data: any) {
    const modalRef = this.modalService.show(template);
    this.modalRefs.push(modalRef);
  }

  closeTransactionModal() {
    const modalRef = this.modalRefs.pop();
    if (modalRef) {
      modalRef.hide();
    }
  }

  openEducationModal(template: any)  {
    const modalRef = this.modalService.show(template);
    this.modalRefs.push(modalRef);
  } 

  // closeEducationModal()  {
  //   this.closeSettingsModal();
  // } 
}
