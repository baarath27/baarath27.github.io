import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the portfolio name and contact details', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand-copy strong')?.textContent).toContain('Baarath S');
    expect(compiled.querySelector('a[href="mailto:baarath27@gmail.com"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="https://www.linkedin.com/in/baarath/"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="https://github.com/baarath27"]')).toBeTruthy();
  });

  it('should render all experience roles and featured projects', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.role').length).toBe(3);
    expect(compiled.querySelectorAll('.project-card').length).toBe(3);
  });

  it('should render every navigation section link', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.primary-nav .nav-link').length).toBe(7);
    expect(compiled.querySelector('#ai-development')).toBeTruthy();
    expect(compiled.querySelector('#contact')).toBeTruthy();
  });
});
