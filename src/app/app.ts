import { AfterViewInit, Component, OnDestroy, signal } from '@angular/core';

type NavItem = { id: string; label: string };
type Role = {
  company: string;
  role: string;
  period: string;
  tagline: string;
  highlights: string[];
  tags: string[];
  current?: boolean;
};
type Project = {
  title: string;
  summary: string;
  details: string[];
  tags: string[];
};
type SkillGroup = { title: string; items: string[] };
type AiTool = { name: string; monogram: string; description: string };
type AiUseCase = { title: string; items: string[] };
type Education = { degree: string; year: string; school: string; detail: string };

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements AfterViewInit, OnDestroy {
  readonly navItems: NavItem[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  readonly email = 'baarath27@gmail.com';
  readonly phone = '+91 7010650763';
  readonly tel = '+91701065763';
  readonly linkedinUrl = 'https://www.linkedin.com/in/baarath/';
  readonly githubUrl = 'https://github.com/baarath27';
  readonly resumeUrl = 'Angular_Developer_6Years_Baarath_resume.pdf';

  readonly stats = [
    { value: '6+', label: 'Years of experience' },
    { value: '20', label: 'Angular expertise' },
    { value: '3', label: 'Enterprise roles' },
    { value: 'WCAG', label: 'Accessible by design' },
  ];

  readonly expertise = [
    '6+ years of experience',
    'Angular 20',
    'Frontend architecture',
    'Enterprise applications',
    'Accessibility & WCAG',
  ];

  readonly roles: Role[] = [
    {
      company: 'GlobalLogic (Hitachi Group)',
      role: 'Angular Developer',
      period: 'July 2024 – Present',
      tagline: 'Design systems, agentic AI experiences, and frontend architecture for enterprise applications.',
      current: true,
      highlights: [
        'Developed an Adapt UI framework for internal applications to standardize UI patterns and accelerate feature development.',
        'Built an end-to-end Agentic AI conversational application in Angular with message rendering, conversational state handling, interactive components, and conversational workflows.',
        'Created reusable, WCAG-aligned components with keyboard navigation and screen-reader support.',
        'Integrated frontend modules with REST APIs and analysed existing codebases to map workflows, dependencies, integration points, and coding standards.',
        'Collaborated with development, backend, QA, and business teams to integrate new features into existing applications.',
        'Used Cursor AI and GitHub Copilot for development, refactoring, debugging, code analysis, and unit tests.',
        'Maintained unit tests with Jest and Jasmine to protect code quality and regression safety.',
      ],
      tags: ['Angular 20', 'Adapt UI', 'Agentic AI', 'WCAG', 'REST APIs', 'Jest & Jasmine'],
    },
    {
      company: 'Tata Consultancy Services',
      role: 'UI Developer',
      period: 'October 2022 – June 2024',
      tagline: 'Conversational banking interfaces and real-time, enterprise-grade UI components.',
      highlights: [
        'Developed and enhanced a banking bot application using JavaScript and Angular for conversational user flows.',
        'Integrated REST APIs and WebSocket communication to support real-time data handling.',
        'Built responsive, reusable UI components aligned with enterprise design standards.',
        'Analysed existing application modules and delivered enhancements while preserving functionality and coding standards.',
        'Partnered with backend and business teams to translate requirements into functional UI features.',
      ],
      tags: ['JavaScript', 'Angular', 'WebSocket', 'REST APIs', 'Responsive UI'],
    },
    {
      company: 'Tata Consultancy Services',
      role: 'Angular Developer',
      period: 'February 2020 – September 2022',
      tagline: 'Built an enterprise resource planning platform from the ground up.',
      highlights: [
        'Built an Enterprise Resource Planning platform from scratch using Angular.',
        'Developed finance, supply chain, and operations modules with reusable UI components.',
        'Integrated REST APIs for enterprise data management across modules.',
        'Collaborated with development and business teams through feature development and integration.',
      ],
      tags: ['Angular', 'ERP', 'REST APIs', 'Modular Architecture'],
    },
  ];

  readonly projects: Project[] = [
    {
      title: 'Agentic AI Conversational Application',
      summary: 'Angular conversational application for enterprise application workflows.',
      details: [
        'Message rendering and conversational state handling',
        'Interactive UI components',
        'REST API integration',
        'Enterprise application workflows',
      ],
      tags: ['Angular', 'Conversational UI', 'REST APIs'],
    },
    {
      title: 'Conversational Banking Bot',
      summary: 'Real-time conversational banking interface built with JavaScript and Angular.',
      details: [
        'WebSocket integration and real-time communication',
        'Responsive conversational UI',
        'REST API integration',
      ],
      tags: ['JavaScript', 'Angular', 'WebSocket', 'REST APIs'],
    },
    {
      title: 'Enterprise Resource Planning (ERP)',
      summary: 'Angular platform covering finance, supply chain, and operations workflows.',
      details: [
        'Finance, supply chain, and operations modules',
        'Reusable UI components',
        'REST API integration',
        'Responsive enterprise interface',
      ],
      tags: ['Angular', 'ERP', 'REST APIs', 'Responsive UI'],
    },
  ];

  readonly featuredSkills = ['Angular', 'TypeScript', 'JavaScript', 'RxJS'];

  readonly skillGroups: SkillGroup[] = [
    {
      title: 'Frontend',
      items: ['Angular 8–20', 'Angular 20', 'TypeScript', 'JavaScript ES6+', 'RxJS', 'NgRx', 'HTML5', 'CSS3', 'SCSS', 'Bootstrap 5'],
    },
    {
      title: 'Architecture & Performance',
      items: ['Modular Architecture', 'Lazy Loading', 'Change Detection', 'Performance Optimization', 'Responsive Design'],
    },
    {
      title: 'Accessibility & UI Standards',
      items: ['WCAG', 'ARIA', 'Keyboard Navigation', 'Screen Reader Support', 'Figma'],
    },
    {
      title: 'Testing',
      items: ['Jest', 'Jasmine', 'Cypress', 'Playwright'],
    },
    {
      title: 'APIs & Backend',
      items: ['REST APIs', 'WebSocket', 'Node.js (Basic)', 'Java', 'SQL'],
    },
    {
      title: 'Tools & CI/CD',
      items: ['Git', 'Jenkins', 'Spinnaker', 'Kubernetes'],
    },
    {
      title: 'AI-Assisted Development',
      items: ['Cursor AI', 'GitHub Copilot', 'OpenCode'],
    },
  ];

  readonly aiTools: AiTool[] = [
    {
      name: 'Cursor AI',
      monogram: 'C',
      description: 'Generating and improving Angular components, refactoring code, debugging, and writing unit tests.',
    },
    {
      name: 'GitHub Copilot',
      monogram: 'GH',
      description: 'In-editor suggestions, code reviews, and refactoring while keeping existing project standards intact.',
    },
    {
      name: 'OpenCode',
      monogram: 'OC',
      description: 'Understanding large codebases, analysing requirements, and implementing changes across the stack.',
    },
  ];

  readonly aiUseCases: AiUseCase[] = [
    {
      title: 'Frontend Development',
      items: [
        'Generating and improving Angular components',
        'Refactoring existing code and improving code quality',
        'Debugging complex application issues',
        'Writing unit tests and improving test coverage',
        'Understanding large existing codebases',
        'Implementing reusable components and UI functionality',
      ],
    },
    {
      title: 'Backend Development',
      items: [
        'Exploring backend architecture and server-side workflows',
        'Developing and modifying backend functionality with AI-assisted coding',
        'Understanding REST API development and integration',
        'Working with backend services, API logic, and data handling',
        'Debugging backend issues and application dependencies',
        'Exploring full-stack development workflows',
      ],
    },
    {
      title: 'Engineering Workflow',
      items: [
        'Understanding requirements and analysing codebases',
        'Implementing features and fixing regressions',
        'Debugging, testing, and refactoring across the lifecycle',
        'Accelerating delivery without compromising code quality',
      ],
    },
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

  readonly activeSection = signal('home');
  readonly isDark = signal(false);
  readonly copied = signal(false);
  readonly menuOpen = signal(false);

  private observer?: IntersectionObserver;
  private revealObserver?: IntersectionObserver;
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
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.25, 0.5] },
    );
    document.querySelectorAll('main section[id]').forEach((section) => this.observer?.observe(section));

    this.revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.revealObserver?.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    document.querySelectorAll('.reveal').forEach((element) => this.revealObserver?.observe(element));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.revealObserver?.disconnect();
    clearTimeout(this.copyTimer);
  }

  toggleTheme(): void {
    this.isDark.update((value) => !value);
    this.applyTheme();
  }

  toggleMenu(): void {
    this.menuOpen.update((value) => !value);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  async copyEmail(): Promise<void> {
    await navigator.clipboard.writeText(this.email);
    this.copied.set(true);
    clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => this.copied.set(false), 2000);
  }

  downloadResume(): void {
    if (this.resumeUrl) {
      window.open(this.resumeUrl, '_blank', 'noopener');
      return;
    }
    this.print();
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
