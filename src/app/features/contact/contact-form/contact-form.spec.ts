import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactForm } from './contact-form';

describe('ContactForm', () => {
  let component: ContactForm;
  let fixture: ComponentFixture<ContactForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('isInvalid', () => {
    it('should return false for an unknown control name', () => {
      expect(component.isInvalid('unknownControl')).toBe(false);
    });

    it('should return false when the control is valid even if touched/dirty', () => {
      component.firstName.setValue('John');
      component.firstName.markAsTouched();
      component.firstName.markAsDirty();

      expect(component.isInvalid('firstName')).toBe(false);
    });

    it('should return false when the control is invalid but neither dirty nor touched', () => {
      component.firstName.setValue('');
      component.firstName.markAsPristine();
      component.firstName.markAsUntouched();

      expect(component.isInvalid('firstName')).toBe(false);
    });

    it('should return true when the control is invalid and touched', () => {
      component.firstName.setValue('');
      component.firstName.markAsTouched();

      expect(component.isInvalid('firstName')).toBe(true);
    });

    it('should return true when the control is invalid and dirty', () => {
      component.firstName.setValue('');
      component.firstName.markAsDirty();

      expect(component.isInvalid('firstName')).toBe(true);
    });
  });

  describe('onSubmit', () => {
    it('should open a mailto link with the form data when the form is valid', () => {
      const originalLocation = window.location;
      // jsdom throws "Not implemented: navigation" if we let the real setter run,
      // so we replace window.location with a writable stub for this test.
      Object.defineProperty(window, 'location', {
        configurable: true,
        value: { ...originalLocation, href: '' },
      });

      component.firstName.setValue('John');
      component.mailAddress.setValue('john@example.com');
      component.messageContent.setValue('Hello there');

      component.onSubmit();

      expect(window.location.href).toBe(
        'mailto:louise.servais@gmail.com?subject=Contact Form Submission&body=Name: John%0D%0AEmail: john@example.com%0D%0AMessage: Hello there',
      );

      Object.defineProperty(window, 'location', {
        configurable: true,
        value: originalLocation,
      });
    });

    it('should mark all controls as touched when the form is invalid', () => {
      component.firstName.setValue('');
      component.mailAddress.setValue('');

      expect(component.firstName.touched).toBe(false);

      component.onSubmit();

      expect(component.firstName.touched).toBe(true);
      expect(component.mailAddress.touched).toBe(true);
      expect(component.messageContent.touched).toBe(true);
    });
  });
});

