import { Component } from '@angular/core';
import { AuthService } from 'src/app/auth-module/auth.service';

@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.scss'],
})
export class MainPageComponent {
  constructor(private authServ: AuthService) {}
}
