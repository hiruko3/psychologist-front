import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, Validators } from '@angular/forms';

import { ControlError } from './control-error';

describe('ControlError', () => {
  let component: ControlError;
  let fixture: ComponentFixture<ControlError>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ControlError]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ControlError);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('control', new FormControl('', Validators.required));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return false for a null control', () => {
    expect(component.isInvalid(null)).toBe(false);
  });

  it('should return false for a valid control', () => {
    const control = new FormControl('value', Validators.required);
    expect(component.isInvalid(control)).toBe(false);
  });

  it('should return false for an invalid but untouched/pristine control', () => {
    const control = new FormControl('', Validators.required);
    expect(component.isInvalid(control)).toBe(false);
  });

  it('should return true for an invalid control marked as dirty', () => {
    const control = new FormControl('', Validators.required);
    control.markAsDirty();
    expect(component.isInvalid(control)).toBe(true);
  });

  it('should return true for an invalid control marked as touched', () => {
    const control = new FormControl('', Validators.required);
    control.markAsTouched();
    expect(component.isInvalid(control)).toBe(true);
  });
});
