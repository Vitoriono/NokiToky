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
  

  ngOnInit(): void {
    this.setDescription();
  }

  setDescription(){
    fromEvent(this.fileInput, 'change')
      .subscribe( element => {
        let fileName = `${(element as any).target.files[0].name}`;
        let fileSize = `${(((element as any).target.files[0].size) * Math.pow(10, -6)).toFixed(1)} Mb`
        this.inputDescription.nativeElement.value = fileName + ' '.repeat(5) + fileSize;
      })
  }

  private get fileInput(): HTMLInputElement {
    return this.inputUpload.nativeElement;
  }

  handlingPick(){
    this.inputUpload.nativeElement.click();
  }

  anotherButton(){
    this.uploadFilesService.form.append('file', (this.fileInput as any).files[0]);
  }

  leadToUploadCertificate() {
    
    this.uploadFilesService.upload().subscribe(elem => console.log(elem));

    this.store$.dispatch(new LeadToSixStep());
    this.formSwichService.setFormTutor(TutorFormList.availability);
  }
}
