import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Button} from '../../../../design/button/button';
import {ControlError} from './control-error/control-error';
import {CONTACT_EMAIL} from '../../../constants/const';

@Component({
  selector: 'app-contact-form',
  imports: [
    ReactiveFormsModule,
    Button,
    ControlError
  ],
  templateUrl: './contact-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './contact-form.scss'
})
export class ContactForm {

  firstName: FormControl<string | null> = new FormControl<string | null>('', [Validators.required, Validators.maxLength(25)]);
  mailAddress: FormControl<string | null> = new FormControl<string | null>('', [Validators.required, Validators.maxLength(150), Validators.email]);
  messageContent: FormControl<string | null> = new FormControl<string | null>('', [Validators.maxLength(255)]);

  contactForm: FormGroup;

  fb: FormBuilder = inject(FormBuilder);

  constructor() {
    this.contactForm = this.fb.group({
      firstName: this.firstName,
      mailAddress: this.mailAddress,
      messageContent: this.messageContent
    });
  }

  /**
   * Verify if a controlName is valid for accessibility
   * @param controlName
   */
  isInvalid(controlName: string): boolean {
    const ctrl = this.contactForm.get(controlName);
    return !!ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }


  /**
   * Submit the form
   */
  onSubmit(): void {
    if (this.contactForm.valid) {
      // Here we send a mailto with core text only based on client side validation. In a real world scenario, we would send the form to a backend service to handle the email sending.
      // Call the mailto link to open the user's email client
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=Contact Form Submission&body=Name: ${this.firstName.value}%0D%0AEmail: ${this.mailAddress.value}%0D%0AMessage: ${this.messageContent.value}`;
    } else {
      this.contactForm.markAllAsTouched();
    }
  }
}
