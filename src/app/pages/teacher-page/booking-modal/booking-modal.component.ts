import { Component } from '@angular/core';
import { Modal } from 'bootstrap';
import { ModalProperties } from 'src/app/constants/ids-modal-constants';
import { TutorFormList, UserFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-booking-modal',
  templateUrl: './booking-modal.component.html',
  styleUrls: ['./booking-modal.component.scss']
})
export class BookingModalComponent {
  constructor(private formSwichService: FormSwichService) {}

  modal!: Modal;
  idModal: string = ModalProperties.idBookingModal;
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
