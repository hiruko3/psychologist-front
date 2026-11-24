import {Component, input, InputSignal, ChangeDetectionStrategy} from '@angular/core';
import {AbstractControl} from '@angular/forms';

@Component({
  selector: 'app-control-error',
  imports: [],
  templateUrl: './control-error.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './control-error.scss'
})
export class ControlError {

  control: InputSignal<AbstractControl | null> = input.required()

  /**
   * Invalid control
   * We want to display error for the specific control
   * @param control the controlName we want to verify
   */
  isInvalid(control: AbstractControl | null): boolean {
    return !!control && control.invalid && (control.dirty || control.touched);
  }

}
