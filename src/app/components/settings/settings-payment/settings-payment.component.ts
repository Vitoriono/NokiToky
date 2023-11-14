import { Component, TemplateRef } from '@angular/core';
import { SettingsModalService } from '../../../services/settings-modal.service';
import { CardNumberPipe } from 'src/app/pipes/card-number.pipe';
import { CardExpirationPipe } from 'src/app/pipes/card-expiration.pipe';

@Component({
  selector: 'app-settings-payment',
  templateUrl: './settings-payment.component.html',
  styleUrls: ['./settings-payment.component.scss'],
  providers: [CardNumberPipe, CardExpirationPipe]
})
export class SettingsPaymentComponent {
  constructor(private settingsModalServie: SettingsModalService, private cardNumberPipe: CardNumberPipe) { }

  expirationDate: string = '';

  cardDetails = {
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  };

  openAddCardModal(addCardModal: TemplateRef<any>) {
    this.settingsModalServie.openSettingsModal(addCardModal);
  }

  openRemoveCardModal(removeCardModal: TemplateRef<any>) {
    this.settingsModalServie.openSettingsModal(removeCardModal);
  }

  closeSettingsModals() {
    this.settingsModalServie.closeSettingsModal();
  }

  onSaveCard() {
    console.log('Card was saved, card details:', this.cardDetails);
  }

  formatCardNumber(event: any) {
    this.cardDetails.cardNumber = this.cardNumberPipe.transform(event.target.value);
  }

}
