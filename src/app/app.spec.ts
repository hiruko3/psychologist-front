import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should initialize scroll handling on init', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const scrollService = (app as unknown as { scrollOffsetService: { initScrollHandling: () => void } })['scrollOffsetService'];
    vi.spyOn(scrollService, 'initScrollHandling');
    app.ngOnInit();
    expect(scrollService.initScrollHandling).toHaveBeenCalled();
  });

  it('should render the navbar and the footer', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-navbar-component')).toBeTruthy();
    expect(compiled.querySelector('app-footer')).toBeTruthy();
  });
});
