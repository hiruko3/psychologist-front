import { TestBed } from '@angular/core/testing';
import { ViewportScroller } from '@angular/common';
import { Router, Scroll, NavigationStart, NavigationEnd } from '@angular/router';
import { Subject } from 'rxjs';

import { ScrollOffsetService } from './scroll-offset.service';

describe('ScrollOffsetService', () => {
  let service: ScrollOffsetService;
  let routerEvents$: Subject<unknown>;
  let viewportScrollerSpy: { scrollToPosition: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    routerEvents$ = new Subject();
    viewportScrollerSpy = { scrollToPosition: vi.fn() };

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

  it('should scroll to the anchor element with the default offset when no CSS variable is defined', async () => {
    const anchorId = 'test-anchor-default';
    const element = document.createElement('div');
    element.id = anchorId;
    document.body.appendChild(element);

    vi.spyOn(element, 'getBoundingClientRect').mockReturnValue({ top: 500 } as DOMRect);
    const scrollToSpy = vi.spyOn(window, 'scrollTo');
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });

    service.initScrollHandling();

    const scrollEvent = new Scroll({ url: '/' } as never, null, anchorId);
    routerEvents$.next(scrollEvent);

    await new Promise((resolve) => setTimeout(resolve, 10));

    const callArg = scrollToSpy.mock.calls.at(-1)?.[0] as unknown as { top: number; behavior: string };
    expect(callArg).toEqual({ top: 400, behavior: 'smooth' });
    document.body.removeChild(element);
  });

  it('should scroll to the anchor element using the --header-scroll-offset CSS variable when defined', async () => {
    const anchorId = 'test-anchor-custom';
    const element = document.createElement('div');
    element.id = anchorId;
    document.body.appendChild(element);
    document.documentElement.style.setProperty('--header-scroll-offset', '150px');

    vi.spyOn(element, 'getBoundingClientRect').mockReturnValue({ top: 500 } as DOMRect);
    const scrollToSpy = vi.spyOn(window, 'scrollTo');
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });

    service.initScrollHandling();

    const scrollEvent = new Scroll({ url: '/' } as never, null, anchorId);
    routerEvents$.next(scrollEvent);

    await new Promise((resolve) => setTimeout(resolve, 10));

    const callArg = scrollToSpy.mock.calls.at(-1)?.[0] as unknown as { top: number; behavior: string };
    expect(callArg).toEqual({ top: 350, behavior: 'smooth' });
    document.body.removeChild(element);
  });

  it('should do nothing when the target anchor element does not exist in the DOM', async () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo');

    service.initScrollHandling();

    const scrollEvent = new Scroll({ url: '/' } as never, null, 'does-not-exist');
    routerEvents$.next(scrollEvent);

    await new Promise((resolve) => setTimeout(resolve, 10));

    expect(scrollToSpy).not.toHaveBeenCalled();
  });

  it('scrollToAnchor should trigger a scroll to the given anchor', async () => {
    const anchorId = 'test-anchor-public';
    const element = document.createElement('div');
    element.id = anchorId;
    document.body.appendChild(element);

    vi.spyOn(element, 'getBoundingClientRect').mockReturnValue({ top: 200 } as DOMRect);
    const scrollToSpy = vi.spyOn(window, 'scrollTo');
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });

    service.scrollToAnchor(anchorId);

    await new Promise((resolve) => setTimeout(resolve, 10));

    const callArg = scrollToSpy.mock.calls.at(-1)?.[0] as unknown as { top: number; behavior: string };
    expect(callArg).toEqual({ top: 100, behavior: 'smooth' });
    document.body.removeChild(element);
  });

  it('should do nothing when document is undefined (SSR context)', async () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo');
    vi.stubGlobal('document', undefined);

    expect(() => service.scrollToAnchor('any-anchor')).not.toThrow();

    await new Promise((resolve) => setTimeout(resolve, 10));

    vi.unstubAllGlobals();
    expect(scrollToSpy).not.toHaveBeenCalled();
  });

  it('should fall back to the default offset when window is undefined while computing the header offset', () => {
    vi.stubGlobal('window', undefined);

    const offset = (service as unknown as { getHeaderOffset(): number }).getHeaderOffset();

    vi.unstubAllGlobals();
    expect(offset).toBe(100);
  });
});

