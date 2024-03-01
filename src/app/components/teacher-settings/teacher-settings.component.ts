import { Component } from '@angular/core';
import { ModalProperties } from 'src/app/constants/ids-modal-constants';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';
import { SharedService } from 'src/app/shared/services/shared.service';

@Component({
  selector: 'app-teacher-settings',
  templateUrl: './teacher-settings.component.html',
  styleUrls: ['./teacher-settings.component.scss']
})
export class TeacherSettingsComponent {
  constructor(
    private formSwichService: FormSwichService,
    private sharedService: SharedService,
  ){}

  selectedSettings: string = 'profileImage';

  changeSettings(settings: string): void {
    this.selectedSettings = settings;
  }

  showModal(){
    this.sharedService.contentModal.modal = this.sharedService.invokeModal(ModalProperties.idModalForms);
    this.sharedService.contentModal.modal.show();
  }
}
