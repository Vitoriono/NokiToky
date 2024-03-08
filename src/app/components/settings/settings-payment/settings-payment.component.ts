import { Component, TemplateRef } from '@angular/core';
import { CardNumberPipe } from 'src/app/pipes/card-number.pipe';
import { CardExpirationPipe } from 'src/app/pipes/card-expiration.pipe';
import { SharedService } from 'src/app/shared/services/shared.service';

@Component({
  selector: 'app-settings-payment',
  templateUrl: './settings-payment.component.html',
  styleUrls: ['./settings-payment.component.scss'],
  providers: [CardNumberPipe, CardExpirationPipe]
})
export class SettingsPaymentComponent {
  constructor(
    private sharedService: SharedService, 
    private cardNumberPipe: CardNumberPipe
    ) { }

  expirationDate: string = '';

  cardDetails = {
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  };

  openAddCardModal(addCardModal: TemplateRef<any>) {
    this.sharedService.openSettingsModal(addCardModal);
  }

  openRemoveCardModal(removeCardModal: TemplateRef<any>) {
    this.sharedService.openSettingsModal(removeCardModal);
  }

  closeSettingsModals() {
    this.sharedService.closeSettingsModal();
  }

  onSaveCard() {
    console.log('Card was saved, card details:', this.cardDetails);
  }

  formatCardNumber(event: any) {
    this.cardDetails.cardNumber = this.cardNumberPipe.transform(event.target.value);
  }

}
