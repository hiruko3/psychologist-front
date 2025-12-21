import { ViewportScroller } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Router, Scroll } from '@angular/router';
import { filter } from 'rxjs';

/**
 * Service de scroll personnalisé qui gère l'offset pour le header sticky
 *
 * Ce service intercepte les événements de scroll du router et applique
 * un offset basé sur la hauteur du header définie dans les tokens CSS.
 */
@Injectable({
  providedIn: 'root'
})
export class ScrollOffsetService {
  private viewportScroller = inject(ViewportScroller);
  private router = inject(Router);

  /**
   * Récupère la hauteur du header depuis les variables CSS
   * Valeur par défaut : 100px si la variable n'est pas définie
   */
  private getHeaderOffset(): number {
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      const rootStyles = getComputedStyle(document.documentElement);
      const offsetValue = rootStyles.getPropertyValue('--header-scroll-offset').trim();

      if (offsetValue) {
        // Convertir '100px' en 100
        return parseInt(offsetValue, 10);
      }
    }
    return 100; // Fallback
  }

  /**
   * Initialise le service de scroll avec offset
   * À appeler dans le constructeur du composant racine (App)
   */
  initScrollHandling(): void {
    // Écouter les événements de scroll du router
    this.router.events
      .pipe(
        filter((e): e is Scroll => e instanceof Scroll)
      )
      .subscribe((e) => {
        if (e.position) {
          // Navigation arrière/avant : restaurer la position
          this.viewportScroller.scrollToPosition(e.position);
        } else if (e.anchor) {
          // Navigation vers une ancre : scroll avec offset
          this.scrollToAnchorWithOffset(e.anchor);
        } else {
          // Navigation normale : scroll en haut
          this.viewportScroller.scrollToPosition([0, 0]);
        }
      });
  }

  /**
   * Scroll vers une ancre avec offset pour le header sticky
   */
  private scrollToAnchorWithOffset(anchor: string): void {
    if (typeof document !== 'undefined') {
      // Petit délai pour s'assurer que le DOM est prêt
      setTimeout(() => {
        const element = document.getElementById(anchor);
        if (element) {
          const offset = this.getHeaderOffset();
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 0);
    }
  }

  /**
   * Méthode publique pour scroll manuel vers une ancre
   * Utilisable dans les composants si besoin
   */
  scrollToAnchor(anchor: string): void {
    this.scrollToAnchorWithOffset(anchor);
  }
}

