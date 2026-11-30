import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Button } from './button';

describe('Button', () => {
  let component: Button;
  let fixture: ComponentFixture<Button>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Button]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Button);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should expose the provided ariaLabel on the native button element', () => {
    fixture.componentRef.setInput('ariaLabel', 'Libellé de test');
    fixture.detectChanges();

    const nativeButton: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(nativeButton.getAttribute('aria-label')).toBe('Libellé de test');
  });
});
