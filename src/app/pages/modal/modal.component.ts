import { Component } from '@angular/core';
import { Modal } from 'bootstrap';
import { ID_MODAL_FORMS } from 'src/app/constants/ids-modal-constants';
import { TutorFormList, UserFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
})
export class ModalComponent {
  constructor(private formSwichService: FormSwichService) {}

  modal!: Modal;
  idModal: string = ID_MODAL_FORMS;
  typeComponent!: string | undefined;
  typeTutorComponent!: string | undefined;

  closeModal() {
    this.modal.hide();
      setTimeout(() => {
        this.typeComponent ?
        this.formSwichService.setFormUser(UserFormList.authentication) :
        this.formSwichService.setFormTutor(TutorFormList.beginningForm)
      }, 1000);
    }
}
