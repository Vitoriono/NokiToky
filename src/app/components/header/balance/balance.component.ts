import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-balance',
  templateUrl: './balance.component.html',
  styleUrls: ['./balance.component.scss']
})
export class BalanceComponent {
  constructor(private userService: UserService) {}

  currentBalance$!: Observable<number>;
  
  ngOnInit() {
    this.currentBalance$ = this.userService.getBalanceCurrentUser();
  }
}
