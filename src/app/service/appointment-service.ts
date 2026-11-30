import { Injectable } from '@angular/core';

/**
 * URL Doctolib du cabinet, centralisée ici pour éviter la duplication
 * entre les différents boutons de prise de rendez-vous du site.
 */
export const DOCTOLIB_URL = 'https://www.doctolib.fr/psychologue/merignac/louise-servais';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  /**
   * Ouvre la page de prise de rendez-vous Doctolib dans un nouvel onglet.
   * Protégé pour un fonctionnement correct en SSR (pas de `window` côté serveur).
   */
  goToDoctoLibSite(): void {
    if (typeof window !== 'undefined') {
      window.open(DOCTOLIB_URL, '_blank');
    }
  }
}
