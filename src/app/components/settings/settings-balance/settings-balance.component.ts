import { Component, TemplateRef } from '@angular/core';
import { UserTransaction } from 'src/app/interfaces/user-settings.interfaces';
import { SettingsModalService } from '../../../services/settings-modal.service'
import { UserSettingsService } from 'src/app/services/user-settings.service';

@Component({
  selector: 'app-settings-balance',
  templateUrl: './settings-balance.component.html',
  styleUrls: ['./settings-balance.component.scss']
})
export class SettingsBalanceComponent {
  constructor(
    private transactionModalService: SettingsModalService,
    private userSettingsService: UserSettingsService
  ) {}

  transactions: UserTransaction[] = [];
  selectedTransaction: UserTransaction | null = null;

  ngOnInit() {
    this.transactions = this.userSettingsService.getUserTransactions();
  }

  openTransactionDetailsModal(template: TemplateRef<any>, transaction: UserTransaction) {
    this.selectedTransaction = transaction;
    this.transactionModalService.openTransactionModal(template, transaction);
  }

  closeTransactionDetailsModal() {
    this.transactionModalService.closeTransactionModal();
  }
}
