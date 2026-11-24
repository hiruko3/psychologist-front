import {Component, inject, OnInit, ChangeDetectionStrategy} from '@angular/core';
import {Card} from '../../../design/card/card';
import {SpecialityElement} from '../../model/speciality.model';
import {SpecialityService} from '../../service/speciality-service';

@Component({
  selector: 'app-speciality',
  imports: [
    Card
  ],
  templateUrl: './speciality.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './speciality.scss'
})
export class Speciality implements OnInit {

  /**
   * @see SpecialityService
   */
  specialityService: SpecialityService = inject(SpecialityService);

  /**
   * The specialities we use to display
   */
  specialities: SpecialityElement[] = []

  /**
   * OnInit where we retrieve all specialities
   */
  ngOnInit(): void {
    this.specialities = this.specialityService.getSpecialities();
  }


}
