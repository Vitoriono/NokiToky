import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { ChangeState } from 'src/app/reducers/change-template/change.reducer';
import { selectProgressAxis } from 'src/app/reducers/change-template/change.selectors';

@Component({
  selector: 'app-upload-photo',
  templateUrl: './upload-photo.component.html',
  styleUrls: ['./upload-photo.component.scss']
})
export class UploadPhotoComponent {
//    PROGRESS = [
//   'first_filled',
//   'second_empty',
//   'third_empty',
//   'fourth_empty',
//   'fifth_empty',
//   'sixth_empty',
// ];

   ngOnInit(){
    // this.PROGRESS.splice(1, 1, 'second_filled');
    // console.log(this.PROGRESS);
   }

  
}
