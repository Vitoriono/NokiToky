import { Component, TemplateRef } from '@angular/core';
import { UserTransaction } from 'src/app/interfaces/user-settings.interfaces';
import { UserService } from 'src/app/services/user.service';
import { SharedService } from 'src/app/shared/services/shared.service';

@Component({
  selector: 'app-settings-balance',
  templateUrl: './settings-balance.component.html',
  styleUrls: ['./settings-balance.component.scss']
})
export class SettingsBalanceComponent {
  constructor(
    private sharedService: SharedService,
    private userService: UserService
  ) {}

  transactions: UserTransaction[] = [];
  selectedTransaction: UserTransaction | null = null;

  ngOnInit() {
    this.transactions = this.userService.getUserTransactions();
  }

  openTransactionDetailsModal(template: TemplateRef<any>, transaction: UserTransaction) {
    this.selectedTransaction = transaction;
    this.sharedService.openSettingsModal(template, transaction);
  }

  closeTransactionDetailsModal() {
    this.sharedService.closeSettingsModal();
  }
}
