import { Component, ContentChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { FormSwichService } from 'src/app/auth-module/form-swich/form-swich.service';
import { ModalComponent } from 'src/app/pages/modal/modal.component';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { selectChange } from 'src/app/reducers/change-template/change.selectors';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  changeTemplate!: boolean;

  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>
  ) {
    this.store$
      .select(selectChange)
      .subscribe((value) => (this.changeTemplate = value));
  }

  @ContentChild(ModalComponent) Content_Modal!: ModalComponent;

  openModal() {
    this.Content_Modal.modal = new window.bootstrap.Modal(
      document.getElementById('backdrop') as HTMLElement
    );
    this.Content_Modal.modal.show();

    this.formSwichService.value$.subscribe((types) => {
      this.Content_Modal.typeComponent = types;
    });
  }
}
