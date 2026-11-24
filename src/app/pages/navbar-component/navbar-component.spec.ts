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
    expect(component.menuOpen()).toBeFalse();
  });

  it('should toggle the menu open and closed', () => {
    component.toggleMenu();
    expect(component.menuOpen()).toBeTrue();

    component.toggleMenu();
    expect(component.menuOpen()).toBeFalse();
  });

  it('should close the menu', () => {
    component.toggleMenu();
    expect(component.menuOpen()).toBeTrue();

    component.closeMenu();
    expect(component.menuOpen()).toBeFalse();
  });

  it('should set scrolled to true when the window is scrolled past the threshold', () => {
    expect(component.scrolled()).toBeFalse();

    Object.defineProperty(window, 'scrollY', { value: 50, configurable: true });
    window.dispatchEvent(new Event('scroll'));

    expect(component.scrolled()).toBeTrue();

    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  });
});
