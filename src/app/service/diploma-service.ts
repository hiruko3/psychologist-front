import {Injectable} from '@angular/core';
import {DiplomaElement} from '../model/diploma-model';

@Injectable({
  providedIn: 'root'
})
export class DiplomaService {


  DIPLOMAS: DiplomaElement[] = [
    {
      description: 'Master en psychologie clinique',

    },
    {
      description: 'Diplôme d\'étude supérieures spécialisées (DESS) en psychologie',

    },
    {
      description: 'Formation en thérapie cognitive et comportementale',

    }
  ];

  /**
   * Get all diplomas
   */
  getDiplomas(): DiplomaElement[] {
    //Here we mock but we can link a real httpGet for more dynamic content
    return this.DIPLOMAS;
  }
}
