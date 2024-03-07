import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CurrentUserService } from 'src/app/services/current-user.service';

@Component({
  selector: 'app-balance',
  templateUrl: './balance.component.html',
  styleUrls: ['./balance.component.scss']
})
export class BalanceComponent {
  constructor(private userService: CurrentUserService) {}

  currentBalance$!: Observable<number>;
  
  ngOnInit() {
    this.currentBalance$ = this.userService.getBalanceCurrentUser();
  }
}
