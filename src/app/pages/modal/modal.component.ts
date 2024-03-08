import { Component } from '@angular/core';
import { Modal } from 'bootstrap';
import { ModalProperties } from 'src/app/constants/alert-messages';
import { TeacherFormList, UserFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
})
export class ModalComponent {
  constructor(private formSwichService: FormSwichService) {}

  modal!: Modal;
  idModal: string = ModalProperties.idModalForms;
  typeComponent!: string | undefined;
  typeTeacherComponent!: string | undefined;

  closeModal() {
    this.modal.hide();
      setTimeout(() => {
        this.typeComponent ?
        this.formSwichService.setFormUser(UserFormList.authentication) :
        this.formSwichService.setFormTeacher(TeacherFormList.beginningForm)
      }, 1000);
    }
}
