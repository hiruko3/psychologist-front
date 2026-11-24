import { Component, ChangeDetectionStrategy } from '@angular/core';
import {Button} from '../../../design/button/button';
import {NgOptimizedImage} from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [
    Button,
    NgOptimizedImage
  ],
  templateUrl: './about.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './about.scss'
})
export class About {

  /**
   * Redirect to the doctolib webSite URI
   */
  goToDoctoLibSite() {
    window.open(
      'https://www.doctolib.fr/psychologue/merignac/louise-servais',
      '_blank' // <- This is what makes it open in a new window.
    );
  }

}
