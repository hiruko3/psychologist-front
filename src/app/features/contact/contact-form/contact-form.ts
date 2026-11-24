import {Component, inject, ChangeDetectionStrategy} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Button} from '../../../../design/button/button';
import {ControlError} from './control-error/control-error';

@Component({
  selector: 'app-contact-form',
  imports: [
    ReactiveFormsModule,
    Button,
    ControlError
  ],
  templateUrl: './contact-form.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './contact-form.scss'
})
export class ContactForm {

  firstName: FormControl<string | null> = new FormControl('', [Validators.required, Validators.maxLength(25)]);
  mailAddress: FormControl<string | null> = new FormControl('', [Validators.required,Validators.maxLength(150), Validators.email]);
  messageContent: FormControl<string | null> = new FormControl('',  [Validators.maxLength(255)]);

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
      console.log('Form submitted', this.contactForm.value);
    } else {
      this.contactForm.markAllAsTouched();
    }
  }
}
