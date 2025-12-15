import { Injectable } from '@angular/core';
import {SpecialityElement} from '../model/speciality.model';

@Injectable({
  providedIn: 'root'
})
export class SpecialityService {

  SPECIALITIES: SpecialityElement[] = [
    {
      header: 'Psychothérapie',
      body: 'Théràpie individuelle pour adultes',
      icon: 'icons/psychologist.png'
    },
    {
      header: 'Gestion du stress',
      body: "Accompagnement pour réduire l'anxiété",
      icon: 'icons/chaos.png'
    },
    {
      header: 'Développement personnel',
      body: 'Amélioration de la confiance en soi',
      icon: 'icons/growth.png'
    },
    {
      header: 'Consultation à distance',
      body: 'Possibilité de consulter en vidéo. Plateforme tel que Zoom ou Teams.',
      icon: 'icons/growth.png'
    }
  ];

  /**
   * Get all specialities
   */
  getSpecialities(): SpecialityElement[] {
    //Here we mock but we can link a real httpGet for more dynamic content
    return this.SPECIALITIES;
  }

}
