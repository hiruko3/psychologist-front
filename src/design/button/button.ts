import {Component, input, InputSignal, ChangeDetectionStrategy} from '@angular/core';
import {ButtonSize, ButtonVariant} from '../../app/model/internal-types';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './button.scss'
})
export class Button {

  /**
   * @description Set disable state to the button
   */
  isDisabled: InputSignal<boolean> = input(false);


  /**
   * @description Changes the style of the button
   * @see ButtonVarian
   */
  variant: InputSignal<ButtonVariant> = input<ButtonVariant>('primary');

  /**
   * @description Size of the button
   * @see ButtonSize
   */
  size: InputSignal<ButtonSize> = input<ButtonSize>('sm');


  get classes() {
    return `btn btn-${this.variant()} btn-${this.size()}`;
  }

}
