import { ComponentFixture, TestBed } from '@angular/core/testing';

import { About } from './about';

describe('About', () => {
  let component: About;
  let fixture: ComponentFixture<About>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [About]
    })
    .compileComponents();

    fixture = TestBed.createComponent(About);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open the Doctolib page in a new tab', () => {
    vi.spyOn(window, 'open').mockImplementation(() => null);

    component.goToDoctoLibSite();

    expect(window.open).toHaveBeenCalledWith(
      'https://www.doctolib.fr/psychologue/merignac/louise-servais',
      '_blank',
    );
  });
});
