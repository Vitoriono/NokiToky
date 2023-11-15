import { Component, ElementRef, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { fromEvent } from 'rxjs';
import { LeadToSixStep } from 'src/app/reducers/change-template/change.actions';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { UploadFilesService } from 'src/app/services/upload-files.service';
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
    private uploadFilesService: UploadFilesService
    ) {}

    @ViewChild('file', {static: true}) inputUpload!: ElementRef;
    @ViewChild('description', {static: true}) inputDescription!: ElementRef;
    savedFile!: File | undefined;
    
  ngOnInit(): void {
    this.setDescription();
  }

  private get fileInput(): HTMLInputElement {
    return this.inputUpload.nativeElement;
  }

  handlingPick(){
    this.inputUpload.nativeElement.click();
  }

  setDescription(){
    fromEvent(this.fileInput, 'change')
      .subscribe( event => {
        let target = event?.target as HTMLInputElement;
        let file = (target.files as FileList)[0];
        this.savedFile = file;

        let fileName = `${file.name}`;
        let fileSize = `${((file.size) * Math.pow(10, -6)).toFixed(1)} Mb`
        this.inputDescription.nativeElement.value = fileName + ' '.repeat(5) + fileSize;
      })
  }

  leadToUploadCertificate() {
    this.uploadFilesService.form.append('video_file', this.savedFile as File);
    this.store$.dispatch(new LeadToSixStep());
    this.formSwichService.setFormTutor(TutorFormList.availability);
  }
}
