import { Component } from '@angular/core';
import { Modal } from 'bootstrap';
import { FormList } from 'src/app/auth-module/form-swich/form-list.enum';
import { FormSwichService } from 'src/app/auth-module/form-swich/form-swich.service';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
})
export class ModalComponent {
  constructor(private formSwichService: FormSwichService) {}

  modal!: Modal;
  typeComponent!: string;

  ngOnInit(): void {}

  closeModal() {
    this.modal.hide();
    setTimeout(() => {
      this.formSwichService.setForm(FormList.authentication);
    }, 1000);
  }
}
