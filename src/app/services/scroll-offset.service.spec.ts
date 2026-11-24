import { TestBed } from '@angular/core/testing';
import { ViewportScroller } from '@angular/common';
import { Router, Scroll, NavigationStart, NavigationEnd } from '@angular/router';
import { Subject } from 'rxjs';

import { ScrollOffsetService } from './scroll-offset.service';

describe('ScrollOffsetService', () => {
  let service: ScrollOffsetService;
  let routerEvents$: Subject<unknown>;
  let viewportScrollerSpy: jasmine.SpyObj<ViewportScroller>;

  beforeEach(() => {
    routerEvents$ = new Subject();
    viewportScrollerSpy = jasmine.createSpyObj('ViewportScroller', ['scrollToPosition']);

    TestBed.configureTestingModule({
      providers: [
        ScrollOffsetService,
        { provide: ViewportScroller, useValue: viewportScrollerSpy },
        { provide: Router, useValue: { events: routerEvents$.asObservable() } },
      ],
    });

    service = TestBed.inject(ScrollOffsetService);
  });

  afterEach(() => {
    document.documentElement.style.removeProperty('--header-scroll-offset');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should ignore non-Scroll router events', () => {
    service.initScrollHandling();

    routerEvents$.next(new NavigationStart(1, '/'));
    routerEvents$.next(new NavigationEnd(1, '/', '/'));

    expect(viewportScrollerSpy.scrollToPosition).not.toHaveBeenCalled();
  });

  it('should restore the scroll position when the Scroll event has a position (back/forward navigation)', () => {
    service.initScrollHandling();

    const scrollEvent = new Scroll({ url: '/' } as never, [100, 200], null);
    routerEvents$.next(scrollEvent);

    expect(viewportScrollerSpy.scrollToPosition).toHaveBeenCalledWith([100, 200]);
  });

  it('should scroll to the top on normal navigation (no position, no anchor)', () => {
    service.initScrollHandling();

    const scrollEvent = new Scroll({ url: '/' } as never, null, null);
    routerEvents$.next(scrollEvent);

    expect(viewportScrollerSpy.scrollToPosition).toHaveBeenCalledWith([0, 0]);
  });

  it('should scroll to the anchor element with the default offset when no CSS variable is defined', (done) => {
    const anchorId = 'test-anchor-default';
    const element = document.createElement('div');
    element.id = anchorId;
    document.body.appendChild(element);

    spyOn(element, 'getBoundingClientRect').and.returnValue({ top: 500 } as DOMRect);
    const scrollToSpy = spyOn(window, 'scrollTo');
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });

    service.initScrollHandling();

    const scrollEvent = new Scroll({ url: '/' } as never, null, anchorId);
    routerEvents$.next(scrollEvent);

    setTimeout(() => {
      const callArg = scrollToSpy.calls.mostRecent().args[0] as unknown as { top: number; behavior: string };
      expect(callArg).toEqual({ top: 400, behavior: 'smooth' });
      document.body.removeChild(element);
      done();
    }, 10);
  });

  it('should scroll to the anchor element using the --header-scroll-offset CSS variable when defined', (done) => {
    const anchorId = 'test-anchor-custom';
    const element = document.createElement('div');
    element.id = anchorId;
    document.body.appendChild(element);
    document.documentElement.style.setProperty('--header-scroll-offset', '150px');

    spyOn(element, 'getBoundingClientRect').and.returnValue({ top: 500 } as DOMRect);
    const scrollToSpy = spyOn(window, 'scrollTo');
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });

    service.initScrollHandling();

    const scrollEvent = new Scroll({ url: '/' } as never, null, anchorId);
    routerEvents$.next(scrollEvent);

    setTimeout(() => {
      const callArg = scrollToSpy.calls.mostRecent().args[0] as unknown as { top: number; behavior: string };
      expect(callArg).toEqual({ top: 350, behavior: 'smooth' });
      document.body.removeChild(element);
      done();
    }, 10);
  });

  it('should do nothing when the target anchor element does not exist in the DOM', (done) => {
    const scrollToSpy = spyOn(window, 'scrollTo');

    service.initScrollHandling();

    const scrollEvent = new Scroll({ url: '/' } as never, null, 'does-not-exist');
    routerEvents$.next(scrollEvent);

    setTimeout(() => {
      expect(scrollToSpy).not.toHaveBeenCalled();
      done();
    }, 10);
  });

  it('scrollToAnchor should trigger a scroll to the given anchor', (done) => {
    const anchorId = 'test-anchor-public';
    const element = document.createElement('div');
    element.id = anchorId;
    document.body.appendChild(element);

    spyOn(element, 'getBoundingClientRect').and.returnValue({ top: 200 } as DOMRect);
    const scrollToSpy = spyOn(window, 'scrollTo');
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });

    service.scrollToAnchor(anchorId);

    setTimeout(() => {
      const callArg = scrollToSpy.calls.mostRecent().args[0] as unknown as { top: number; behavior: string };
      expect(callArg).toEqual({ top: 100, behavior: 'smooth' });
      document.body.removeChild(element);
      done();
    }, 10);
  });
});

