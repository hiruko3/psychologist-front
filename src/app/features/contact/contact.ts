import { Component, ChangeDetectionStrategy } from '@angular/core';
import {ContactForm} from './contact-form/contact-form';
import {ContactDetails} from './contact-details/contact-details';

@Component({
  selector: 'app-contact',
  imports: [
    ContactForm,
    ContactDetails
  ],
  templateUrl: './contact.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './contact.scss'
})
export class Contact {

}
