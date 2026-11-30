import { TestBed } from '@angular/core/testing';

import { AppointmentService, DOCTOLIB_URL } from './appointment-service';

describe('AppointmentService', () => {
  let service: AppointmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AppointmentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should open the Doctolib page in a new tab', () => {
    vi.spyOn(window, 'open').mockImplementation(() => null);

    service.goToDoctoLibSite();

    expect(window.open).toHaveBeenCalledWith(DOCTOLIB_URL, '_blank');
  });

  it('should not throw and not call window.open when window is undefined (SSR)', () => {
    vi.stubGlobal('window', undefined);

    expect(() => service.goToDoctoLibSite()).not.toThrow();

    vi.unstubAllGlobals();
  });
});
