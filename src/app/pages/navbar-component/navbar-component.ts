import {
  Component,
  signal,
  WritableSignal,
  ChangeDetectionStrategy,
  inject,
  afterNextRender,
  Injector,
  viewChild,
  ElementRef
} from '@angular/core';
import {RouterLink} from '@angular/router';
import {Button} from '../../../design/button/button';
import {AppointmentService} from '../../service/appointment-service';

@Component({
  selector: 'app-navbar-component',
  imports: [
    RouterLink,
    Button
  ],
  templateUrl: './navbar-component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './navbar-component.scss'
})
export class NavbarComponent {

  private appointmentService = inject(AppointmentService);

  private injector = inject(Injector);

  /**
   * Reference to the first link of the menu, used to move the keyboard focus
   * into the menu when it is opened (SSR-safe thanks to afterNextRender).
   */
  firstNavLink = viewChild<ElementRef<HTMLAnchorElement>>('firstNavLink');

  /**
   * Reference to the burger button, used to restore the keyboard focus on it
   * when the menu is closed with the Escape key.
   */
  burgerButton = viewChild<ElementRef<HTMLButtonElement>>('burgerButton');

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

    if (this.menuOpen()) {
      // Move the keyboard focus into the menu once it has been rendered.
      // afterNextRender only runs in the browser, so this stays SSR-safe.
      afterNextRender(() => this.firstNavLink()?.nativeElement.focus(), {injector: this.injector});
    }
  }

  /**
   * Close the menu
   */
  closeMenu() {
    this.menuOpen.set(false);
  }

  /**
   * Close the menu when pressing Escape and give the keyboard focus back to
   * the burger button, to avoid trapping the focus inside the menu.
   */
  onNavKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      this.closeMenu();
      afterNextRender(() => this.burgerButton()?.nativeElement.focus(), {injector: this.injector});
    }
  }

  /**
   * Redirect to the doctolib webSite URI from the always-visible header CTA
   */
  goToDoctoLibSite() {
    this.appointmentService.goToDoctoLibSite();
  }

}
