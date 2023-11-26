import { Component, EventEmitter, HostListener, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { LeadToSeventhStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { UploadFilesService } from 'src/app/services/upload-files.service';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-prices-tutor-form',
  templateUrl: './prices-tutor-form.component.html',
  styleUrls: ['./prices-tutor-form.component.scss']
})
export class PricesTutorFormComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
    private uploadFilesService: UploadFilesService,
    
  ) {}

  @Output() newItemEvent = new EventEmitter();

    form!: FormGroup;
    modalX!: number;
    disabled: boolean = false;

    ngOnInit(): void {
      this.getForm();
    }

    getForm(): void {
      this.form = new FormGroup({
        price: new FormControl(0, Validators.required),
      });
    }

    addSpaces(event: KeyboardEvent){
      const element: HTMLElement | null = document.getElementById('UAH');
      
        if(event.key === 'Backspace'){
          this.modalX = element?.offsetLeft! - 85;
        } else {
          this.modalX = element?.offsetLeft! - 15;
        }
    }
    

  onSubmit(form: FormGroup){
    if (form.valid && +form.value.price > 0) {
      localStorage.setItem('price', form.value.price);
      this.newItemEvent.emit();
    } else {
      this.disabled = true;
    }

    
  }
}
