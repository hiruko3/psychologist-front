import {Component, signal, WritableSignal, ChangeDetectionStrategy} from '@angular/core';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-navbar-component',
  imports: [
    RouterLink
  ],
  templateUrl: './navbar-component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './navbar-component.scss'
})
export class NavbarComponent {

  /**
   * Menu is closed by default
   */
  menuOpen: WritableSignal<boolean> = signal(false);

  /**
   * When the user click on section it will automatically scroll
   */
  scrolled: WritableSignal<boolean> = signal(false);

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.scrolled.set(window.scrollY > 4);
      }, { passive: true });
    }
  }

  /**
   * Open the menu
   */
  toggleMenu() {
    this.menuOpen.update((value: boolean) => !value);
  }

  /**
   * Close the menu
   */
  closeMenu() {
    this.menuOpen.set(false);
  }

}
