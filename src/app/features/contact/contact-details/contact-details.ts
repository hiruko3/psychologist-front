import {Component, ChangeDetectionStrategy} from '@angular/core';
import {CONTACT_EMAIL} from '../../../constants/const';

@Component({
  selector: 'app-contact-details',
  imports: [],
  templateUrl: './contact-details.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './contact-details.scss'
})
export class ContactDetails {

  readonly email = CONTACT_EMAIL;

  // This will add email to clipboard client on click
  copyEmailToClipBoard() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(CONTACT_EMAIL);
    } else {
      // throw error
    }
  }
}
