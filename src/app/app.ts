import { AfterViewInit, Component, OnDestroy, signal } from '@angular/core';

type NavItem = { id: string; label: string; index: string };
type Role = {
  company: string;
  role: string;
  period: string;
  tagline: string;
  highlights: string[];
  tags: string[];
  current?: boolean;
};
type SkillGroup = { title: string; items: string[] };
type Education = { degree: string; year: string; school: string; detail: string };

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements AfterViewInit, OnDestroy {
  readonly navItems: NavItem[] = [
    { id: 'about', label: 'Profile', index: '01' },
    { id: 'experience', label: 'Experience', index: '02' },
    { id: 'skills', label: 'Skills', index: '03' },
    { id: 'education', label: 'Education', index: '04' },
    { id: 'certifications', label: 'Certifications', index: '05' },
  ];

  readonly stats = [
    { value: '6+', label: 'Years of experience' },
    { value: '8–20', label: 'Angular versions' },
    { value: '3', label: 'Enterprise roles' },
    { value: 'WCAG', label: 'Accessible by design' },
  ];

  readonly roles: Role[] = [
    {
      company: 'GlobalLogic (Hitachi Group)',
      role: 'Angular Developer',
      period: 'Jul 2024 – Present',
      tagline: 'Design systems, agentic AI experiences, and frontend architecture for enterprise applications.',
      current: true,
      highlights: [
        'Designed and built the Adapt UI framework for internal applications, standardizing UI patterns and accelerating feature delivery across teams.',
        'Created reusable, WCAG-aligned components with keyboard navigation and screen-reader support to keep interfaces accessible by default.',
        'Delivered an end-to-end Agentic AI conversational application in Angular, covering message rendering, conversational state handling, interactive components, and workflow orchestration.',
        'Integrated frontend modules with REST APIs for dependable data exchange and smooth application workflows.',
        'Analysed existing application architecture and codebases to map business workflows, dependencies, integration points, and coding standards.',
        'Collaborated with development, backend, QA, and business teams to ship new features into live applications without disrupting existing behaviour.',
        'Used Cursor AI and GitHub Copilot for development, refactoring, debugging, code analysis, and unit-test creation while upholding project standards.',
        'Implemented and maintained unit tests with Jest and Jasmine to safeguard code quality, stability, and regression safety.',
      ],
      tags: ['Angular 20', 'Adapt UI', 'Agentic AI', 'WCAG', 'REST APIs', 'Jest & Jasmine'],
    },
    {
      company: 'Tata Consultancy Services (TCS)',
      role: 'UI Developer',
      period: 'Oct 2022 – Jun 2024',
      tagline: 'Conversational banking interfaces and real-time, enterprise-grade UI components.',
      highlights: [
        'Developed and enhanced a banking bot application using JavaScript and Angular, focused on API integration and conversational user flows.',
        'Built responsive, reusable UI components aligned with enterprise design standards.',
        'Integrated REST APIs and WebSocket communication to support real-time data handling.',
        'Partnered with backend and business teams to translate requirements into functional UI features.',
        'Analysed existing application modules and delivered enhancements while preserving functionality and coding standards.',
      ],
      tags: ['JavaScript', 'Angular', 'WebSocket', 'REST APIs', 'Responsive UI'],
    },
    {
      company: 'Tata Consultancy Services (TCS)',
      role: 'Angular Developer',
      period: 'Feb 2020 – Sep 2022',
      tagline: 'Built an enterprise resource planning platform from the ground up.',
      highlights: [
        'Built an Enterprise Resource Planning (ERP) application from scratch using Angular.',
        'Developed core UI modules for finance, supply chain, and operations workflows.',
        'Integrated REST APIs for enterprise data management across modules.',
        'Created reusable Angular components and responsive UI functionality.',
        'Collaborated with development and business teams throughout feature development and integration.',
      ],
      tags: ['Angular', 'ERP', 'REST APIs', 'Modular Architecture'],
    },
  ];

  readonly skillGroups: SkillGroup[] = [
    {
      title: 'Frontend',
      items: ['Angular 8–20', 'TypeScript', 'JavaScript ES6+', 'RxJS', 'NgRx', 'HTML5', 'CSS3', 'SCSS', 'Bootstrap 5'],
    },
    { title: 'Programming', items: ['JavaScript', 'TypeScript', 'Java', 'SQL'] },
    { title: 'APIs & Backend', items: ['REST APIs', 'WebSocket', 'Node.js (Basic)'] },
    { title: 'Testing', items: ['Jest', 'Jasmine', 'Cypress', 'Playwright'] },
    { title: 'UI/UX & Standards', items: ['Responsive Design', 'WCAG', 'ARIA', 'Figma'] },
    {
      title: 'Architecture & Performance',
      items: ['Lazy Loading', 'Change Detection', 'Performance Optimization', 'Modular Architecture'],
    },
    { title: 'CI/CD & Tools', items: ['Git', 'Jenkins', 'Spinnaker', 'Kubernetes'] },
    { title: 'AI-Assisted Development', items: ['Cursor AI', 'GitHub Copilot'] },
  ];

  readonly education: Education[] = [
    {
      degree: 'B.E. in Computer Science Engineering',
      year: '2019',
      school: 'Kamaraj College of Engineering and Technology',
      detail: 'CGPA 6.5',
    },
    {
      degree: 'HSC',
      year: '2015',
      school: "St. Paul's Matriculation Higher Secondary School",
      detail: '82%',
    },
    {
      degree: 'SSLC',
      year: '2013',
      school: 'Kamaraj Matriculation Higher Secondary School',
      detail: '91%',
    },
  ];

  readonly certifications = [
    'AWS Lambda',
    'Angular + NestJS Full Stack Developer Certification',
    'Java, SQL Certification — SoloLearn',
    'Python Hands-on Programming Certification — HackerRank',
    'TCS Internal Certifications on Full Stack Technologies (Angular & Node.js)',
  ];

  readonly activeSection = signal('about');
  readonly isDark = signal(false);
  readonly copied = signal(false);

  private observer?: IntersectionObserver;
  private copyTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    this.isDark.set(localStorage.getItem('baarath-theme') === 'dark');
    this.applyTheme();
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          this.activeSection.set(visible.target.id);
        }
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: [0, 0.25, 0.5] },
    );
    document.querySelectorAll('main section[id]').forEach((section) => this.observer?.observe(section));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    clearTimeout(this.copyTimer);
  }

  toggleTheme(): void {
    this.isDark.update((value) => !value);
    this.applyTheme();
  }

  async copyEmail(): Promise<void> {
    await navigator.clipboard.writeText('baarath27@gmail.com');
    this.copied.set(true);
    clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => this.copied.set(false), 2000);
  }

  print(): void {
    window.print();
  }

  private applyTheme(): void {
    const theme = this.isDark() ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('baarath-theme', theme);
  }
}
