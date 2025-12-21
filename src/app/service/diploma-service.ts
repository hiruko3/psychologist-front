import {Injectable} from '@angular/core';
import {DiplomaElement} from '../model/diploma-model';

@Injectable({
  providedIn: 'root'
})
export class DiplomaService {


  DIPLOMAS: DiplomaElement[] =
    [
      {"description": "2025 Certificat en Psychologie Islamique - Académie Islam et Psychologie - En cours de formation"},
      {"description": "2024 Master en Psychologie Clinique et Psychopathologie - ULB - Université Libres de Bruxelles"},
      {"description": "2024 Formation La personne TSA avec trouble du développement intellectuel en institution: évaluer pour mieux accompagner - Hôpital Charles Perrens - CRA"},
      {"description": "2024 Formation L'évaluation des signes cliniques des TSA par le biais d'outils standardisés - Hôpital Charles Perrens - CRA"},
      {"description": "2021 Licence de psychologie - UFR de psychologie - Université de Bordeaux, Campus Victoire"},
    ];


  /**
   * Get all diplomas
   */
  getDiplomas(): DiplomaElement[] {
    //Here we mock but we can link a real httpGet for more dynamic content
    return this.DIPLOMAS;
  }
}
