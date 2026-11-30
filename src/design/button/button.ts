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

  /**
   * @description Nom accessible porté par le bouton natif rendu (et non par l'hôte,
   * qui est un élément générique sans rôle ARIA). Nécessaire notamment quand le libellé
   * visible peut être masqué en responsive (ex: CTA icône seule sur petit écran).
   */
  ariaLabel: InputSignal<string | undefined> = input<string | undefined>(undefined);

  get classes() {
    return `btn btn-${this.variant()} btn-${this.size()}`;
  }

}
