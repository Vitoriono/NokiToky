import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { fromEvent } from 'rxjs';
import { SUCCESS_UPLOAD_FILE } from 'src/app/constants/ids-modal-constants';
import { LeadToSixStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { UploadFilesService } from 'src/app/services/upload-files.service';
import { AlertType } from 'src/app/shared/alert/interfaces/alert.enam';
import { AlertService } from 'src/app/shared/alert/services/alert.service';
import { TutorFormList } from 'src/app/shared/form-switch/form-list.enum';
import { FormSwichService } from 'src/app/shared/form-switch/form-swich.service';

@Component({
  selector: 'app-upload-video',
  templateUrl: './upload-video.component.html',
  styleUrls: ['./upload-video.component.scss'],
})
export class UploadVideoComponent {
  constructor(
    private formSwichService: FormSwichService,
    private store$: Store<ChangeState>,
    private uploadFilesService: UploadFilesService,
    private alertService: AlertService
  ) {}

  @ViewChild('file', { static: true }) inputUpload!: ElementRef;
  savedFile!: string;
  fileName!: string;
  form!: FormGroup;
  alertTypes = AlertType;
  disabled: boolean = !!this.fileName;
  addCount: number = 0;

  ngOnInit(): void {
    this.setDescription();
    this.getForm();
  }

  getForm(): void {
    this.form = new FormGroup({
      description: new FormControl(null, [
        Validators.required,
        Validators.minLength(2),
      ]),
    });
  }

  private get fileInput(): HTMLInputElement {
    return this.inputUpload.nativeElement;
  }

  handlingPick() {
    this.inputUpload.nativeElement.click();
  }

  setDescription() {
    fromEvent(this.fileInput, 'change').subscribe((event) => {
      let target = event?.target as HTMLInputElement;
      let file = (target.files as FileList)[0];

      this.uploadFilesService.fromBlobToBase64(file).subscribe((converted) => {
        this.savedFile = converted;
      });

      this.fileName = file.name.replace(/\.[^/.]+$/, '');

      if (this.fileName) {
        this.alertService.setAlert({
          type: this.alertTypes.success,
          text: SUCCESS_UPLOAD_FILE,
        });
      }

      
    });
  }

  onSubmit(form: FormGroup) {
    localStorage.setItem(
      'details',
      JSON.stringify({
        ...form.value,
        video: {
          fileName: this.fileName,
          base64Content: this.savedFile,
        }
      })
    );
    
    this.store$.dispatch(new LeadToSixStep());
    this.formSwichService.setFormTutor(TutorFormList.availability);
  }
}
