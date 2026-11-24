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

    expect(() => new NavbarComponent()).not.toThrow();

    vi.unstubAllGlobals();
  });
});
