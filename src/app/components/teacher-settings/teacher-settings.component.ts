import { Component } from '@angular/core';
import { ID_MODAL_FORMS } from 'src/app/constants/ids-modal-constants';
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
    this.sharedService.contentModal.modal = this.sharedService.invokeModal(ID_MODAL_FORMS);
    this.sharedService.contentModal.modal.show();

    console.log(this.sharedService.contentModal);
  }

  // becomeTeacher(){
  //   this.showModal();
  //   this.formSwichService.tutorValue$.subscribe((types) => {
  //     this.sharedService.contentModal.typeTutorComponent = types
  //   })
  //   this.sharedService.contentModal.typeComponent = undefined;
  // }
}
