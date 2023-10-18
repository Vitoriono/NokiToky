import { Component, ContentChild, ElementRef } from '@angular/core';
import { FormSwichService } from 'src/app/auth-module/form-swich/form-swich.service';
import { ModalComponent } from 'src/app/pages/modal/modal.component';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  constructor(private formSwichSerfice: FormSwichService) {}

  @ContentChild(ModalComponent) Content_Modal!: ModalComponent;

  openModal() {
    this.Content_Modal.modal = new window.bootstrap.Modal(
      document.getElementById('backdrop') as HTMLElement
    );
    this.Content_Modal.modal.show();

    this.formSwichSerfice.getForm().subscribe((types) => {
      this.Content_Modal.typeComponent = types;
    });
  }

  ngOnInit() {}
}
