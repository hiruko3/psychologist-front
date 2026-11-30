import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import {Button} from '../../../design/button/button';
import {NgOptimizedImage} from '@angular/common';
import {AppointmentService} from '../../service/appointment-service';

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

  private appointmentService = inject(AppointmentService);

  /**
   * Redirect to the doctolib webSite URI
   */
  goToDoctoLibSite() {
    this.appointmentService.goToDoctoLibSite();
  }

}
