import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { NavbarComponent } from './navbar-component';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarComponent],
      providers: [provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should be closed by default', () => {
    expect(component.menuOpen()).toBe(false);
  });

  it('should toggle the menu open and closed', () => {
    component.toggleMenu();
    expect(component.menuOpen()).toBe(true);

    component.toggleMenu();
    expect(component.menuOpen()).toBe(false);
  });

  it('should close the menu', () => {
    component.toggleMenu();
    expect(component.menuOpen()).toBe(true);

    component.closeMenu();
    expect(component.menuOpen()).toBe(false);
  });

  it('should set scrolled to true when the window is scrolled past the threshold', () => {
    expect(component.scrolled()).toBe(false);

    Object.defineProperty(window, 'scrollY', { value: 50, configurable: true });
    window.dispatchEvent(new Event('scroll'));

    expect(component.scrolled()).toBe(true);

    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  });

  it('should keep scrolled to false when the scroll position is at or below the threshold', () => {
    expect(component.scrolled()).toBe(false);

    Object.defineProperty(window, 'scrollY', { value: 4, configurable: true });
    window.dispatchEvent(new Event('scroll'));

    expect(component.scrolled()).toBe(false);

    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  });

  it('should not attach a scroll listener when window is undefined (SSR)', () => {
    vi.stubGlobal('window', undefined);

    expect(() => TestBed.runInInjectionContext(() => new NavbarComponent())).not.toThrow();

    vi.unstubAllGlobals();
  });

  it('should move the focus to the first nav link when the menu is opened', async () => {
    component.toggleMenu();
    fixture.detectChanges();
    await fixture.whenStable();

    const focused = document.activeElement;
    expect(focused).toBe(component.firstNavLink()?.nativeElement);
  });

  it('should not move the focus to the burger button when the menu is closed via toggleMenu', async () => {
    component.toggleMenu();
    fixture.detectChanges();
    await fixture.whenStable();

    const burgerFocusSpy = vi.spyOn(component.burgerButton()!.nativeElement, 'focus');

    component.toggleMenu();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.menuOpen()).toBe(false);
    expect(burgerFocusSpy).not.toHaveBeenCalled();
  });

  it('should close the menu and restore the focus on the burger button when pressing Escape', async () => {
    component.toggleMenu();
    fixture.detectChanges();
    await fixture.whenStable();

    const burgerFocusSpy = vi.spyOn(component.burgerButton()!.nativeElement, 'focus');

    component.onNavKeydown(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.menuOpen()).toBe(false);
    expect(burgerFocusSpy).toHaveBeenCalled();
  });

  it('should ignore keydown events other than Escape', () => {
    component.toggleMenu();
    expect(component.menuOpen()).toBe(true);

    component.onNavKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));

    expect(component.menuOpen()).toBe(true);
  });

  it('should open the Doctolib page when goToDoctoLibSite is called', () => {
    vi.spyOn(window, 'open').mockImplementation(() => null);

    component.goToDoctoLibSite();

    expect(window.open).toHaveBeenCalledWith(
      'https://www.doctolib.fr/psychologue/merignac/louise-servais',
      '_blank',
    );
  });
});
