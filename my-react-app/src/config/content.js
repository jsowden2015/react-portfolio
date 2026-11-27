/**
 * Static content: contact info, about copy, and portfolio projects.
 */

export const CONTACT_INFO = [
  {
    title: 'Location',
    content: 'Mountain View, CA'
  }
];

export const HERO = {
  kicker: 'Software Developer II · Mountain View, CA',
  title: 'Frontend developer specializing in Angular',
  lead:
    'At work I ship enterprise B2B UI in Angular (v10–v22) and Spring Boot APIs — including a ' +
    '134-component portal through eleven major upgrades with zero user-facing downtime. ' +
    'Personal projects explore the same craft in React.',
  cta: 'Get in touch'
};

export const ABOUT = {
  title: 'About',
  lede:
    'Angular-first in production, React for personal projects — same focus on clear interfaces ' +
    'and systems that age well.',
  summary:
    '5+ years building enterprise B2B web applications: Angular SPAs, Spring Boot REST APIs, ' +
    'Git-based workflows, CI/CD, and unit/integration testing. Mentors through code review. ' +
    'Google UX Design certified. Outside work I build personal apps in React — see Selected work.',
  roles: [
    {
      role: 'Software Developer II',
      org: 'Eliassen Group',
      detail: 'Remote · July 2022 – Present · Angular (v10–v22), TypeScript, Java 17 / Spring Boot',
      highlights: [
        {
          title: 'Angular modernization',
          detail:
            'Led the upgrade of a 134-component production B2B portal across eleven major versions ' +
            '(v11–v22), coordinating three developers with zero user-facing downtime.'
        },
        {
          title: 'Second-app upgrade',
          detail:
            'Upgraded another Angular app from v10 to v22 (TypeScript 6), migrating templates to ' +
            'built-in control flow and refreshing Material UI.'
        },
        {
          title: 'Platform & quality',
          detail:
            'Built Spring Boot REST APIs for B2B partner integration and high-volume data exchange, ' +
            'and shipped tests with JUnit 5, Selenium, and Cucumber in Jenkins CI/CD.'
        },
        {
          title: 'Mentorship',
          detail:
            'Mentored junior developers through code reviews and partnered with QA, product owners, ' +
            'and architects to define requirements and ship features.'
        }
      ]
    },
    {
      role: 'Software Developer I',
      org: 'Lightwell Inc. (now Eliassen Group)',
      detail: 'Remote · March 2021 – June 2022 · Angular, TypeScript, RxJS, Angular Material',
      highlights: [
        {
          title: 'SPA delivery',
          detail:
            'Built and maintained responsive Angular UIs with TypeScript, RxJS, and Angular Material ' +
            'in Agile/Scrum teams.'
        }
      ]
    }
  ],
  skillGroups: [
    {
      label: 'Production',
      skills: [
        'Angular (v10–v22)',
        'TypeScript',
        'RxJS',
        'Angular Material',
        'Java 17',
        'Spring Boot'
      ]
    },
    {
      label: 'Personal projects',
      skills: ['React', 'Redux', 'Vite', 'Firebase', 'Figma']
    },
    {
      label: 'Delivery',
      skills: ['JUnit 5', 'Selenium', 'Cucumber', 'Git', 'Jenkins', 'Agile/Scrum']
    }
  ]
};

export const CONTACT = {
  title: 'Get in touch',
  lede: 'Available for remote roles and selected freelance. LinkedIn is the best way to reach me.'
};

export const PRIVACY = {
  title: 'Privacy policy',
  lede: 'A short summary of what this portfolio site does — and does not — collect.',
  updated: 'November 26, 2026',
  sections: [
    {
      heading: 'Overview',
      paragraphs: [
        'This is a personal portfolio site operated by Justin Sowden. It does not require an ' +
          'account, and it does not collect contact-form submissions on this domain. The best way ' +
          'to reach me is LinkedIn, which is governed by LinkedIn’s own privacy policy.'
      ]
    },
    {
      heading: 'Local preferences',
      paragraphs: [
        'Dark mode preference is stored in your browser’s localStorage so the choice persists ' +
          'between visits. This value never leaves your device and is not used for advertising.'
      ]
    },
    {
      heading: 'Analytics',
      paragraphs: [
        'When analytics is enabled for a production build, this site may use Google Analytics 4 ' +
          'to understand aggregate traffic (for example, page views and approximate geography). ' +
          'IP addresses are configured for anonymization where supported. Analytics cookies or ' +
          'similar identifiers may be set by Google.',
        'You can limit analytics through browser controls, extensions, or Google’s ad settings. ' +
          'If analytics is not configured for a given build, no Google Analytics scripts are loaded.'
      ]
    },
    {
      heading: 'Third-party links & assets',
      paragraphs: [
        'Outbound links (GitHub, LinkedIn, project demos) and third-party assets (fonts, icon ' +
          'CSS) are subject to those providers’ policies. This site does not control what they collect.'
      ]
    },
    {
      heading: 'Contact',
      paragraphs: [
        'Questions about this policy: message me on LinkedIn ' +
          '(https://www.linkedin.com/in/justinsowden).'
      ]
    }
  ]
};

export const PORTFOLIO_PROJECTS = [
  {
    date: 'Web Development',
    title: 'JustShare\nFile Sharing Platform',
    image: 'images/just-share.jpg',
    imageAlt:
      'JustShare dashboard showing file management, storage usage, and premium upsell UI',
    description:
      'React + TypeScript file sharing product with signup, storage tracking, and a premium upsell path.',
    tags: ['React', 'TypeScript', 'Vite'],
    repoUrl: 'https://github.com/jsowden2015/JustShare'
  },
  {
    date: 'UI/UX Design',
    title: 'ParkPay\nParking Payment App',
    image: 'images/parkpay-mobile-app.jpg',
    imageAlt:
      'ParkPay mobile and desktop mockups for a four-step parking ticket payment flow',
    outcome:
      'Google UX Certification project — a four-step parking ticket payment flow across iOS and responsive web.',
    description:
      'Research through high-fidelity UI: ticket lookup, review, payment, and confirmation, with progress ' +
      'indicators and a documented design system for mobile and desktop.',
    tags: ['Figma', 'UX Research', 'Design System'],
    featured: true,
    repoUrl: 'https://github.com/jsowden2015/Parkingticketpaymentdesign'
  },
  {
    date: 'Frontend Development',
    title: 'JustStream\nWebApp',
    image: 'images/just-stream.jpg',
    imageAlt:
      'JustStream streaming dashboard with content rows and video browsing UI',
    description:
      'Streaming dashboard with infinite scroll, lazy loading, video playback, and code-split routes.',
    tags: ['React', 'TypeScript', 'Redux Toolkit'],
    repoUrl: 'https://github.com/jsowden2015/JustStream'
  },
  {
    date: 'Full Stack Development',
    title: 'JustChat\nApplication',
    image: 'images/just-chat.jpg',
    imageAlt:
      'JustChat Discord-style interface with channels, messages, and member presence',
    description:
      'Real-time chat with channels, presence, reactions, and Google auth — built on React and Firebase.',
    tags: ['React', 'Firebase', 'Redux'],
    repoUrl: 'https://github.com/jsowden2015/react-firebase-chat-demo'
  }
];
