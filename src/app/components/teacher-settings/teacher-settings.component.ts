import { Component } from '@angular/core';
import { ModalProperties } from 'src/app/constants/alert-messages';
import { SharedService } from 'src/app/shared/services/shared.service';

@Component({
  selector: 'app-teacher-settings',
  templateUrl: './teacher-settings.component.html',
  styleUrls: ['./teacher-settings.component.scss']
})
export class TeacherSettingsComponent {
  constructor(private sharedService: SharedService){}

  showModal(){
    this.sharedService.contentModal.modal = this.sharedService.invokeModal(ModalProperties.idModalForms);
    this.sharedService.contentModal.modal.show();
  }
}
