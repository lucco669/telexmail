// Every page of the site: its address, menu label and search snippet. The header, footer, sitemap,
// breadcrumbs and link previews all read from here. (No imports: scripts/screens.mjs loads it too.)

export type PageInfo = {
  path: string;
  label: string;
  /** <title>, before " – Telex". About 50 characters at most. */
  title: string;
  /** Meta description, at most about 155 characters. */
  description: string;
  /** Date of the last significant update to the page's main content or structured data. */
  lastModified: string;
  /** Big line on the page's link preview image. */
  ogTitle: string;
  /** Screenshot on the link preview image (public/screens/<id>-light.webp). */
  ogScreen: string;
  /** Optional editorial image in public/, in place of an app screenshot. */
  ogImage?: string;
  /** Description of the visible crop when it omits details in the screenshot's alt text. */
  ogAlt?: string;
};

export const pages = {
  home: {
    path: '/',
    lastModified: '2026-12-12',
    label: 'Home',
    title: 'Telex – fast email client for Windows and Linux',
    description:
      'Free desktop email client for Windows and Linux. Read IMAP and POP3 mail, search it offline, preview sorting rules and train a spam filter on your PC.',
    ogTitle: 'Email at the speed of your keyboard.',
    ogScreen: 'inbox',
  },
  features: {
    path: '/features',
    lastModified: '2026-12-12',
    label: 'Features',
    title: 'Features of a fast, keyboard-driven email client',
    description:
      'Explore Telex: mailbox-first checks, preview actions, today’s unread markers, spam/scam filtering, scheduled rules, encrypted mail and HTML compose.',
    ogTitle: 'Everything Telex does today.',
    ogScreen: 'rule-preview',
  },
  demo: {
    path: '/demo',
    lastModified: '2026-10-28',
    label: 'Live demo',
    title: 'Live demo: try Telex in your browser',
    description:
      'Try Telex’s real interface: preview reply buttons, straight-through compose, unread arrival highlights, rules and threads. Edits stay in the demo tab.',
    ogTitle: 'Try it in your browser.',
    ogScreen: 'thread',
  },
  keyboard: {
    path: '/keyboard',
    lastModified: '2026-11-18',
    label: 'Keyboard',
    title: 'Keyboard shortcuts for fast email',
    description:
      'Every Telex shortcut: read, reply, select, move, search, expand threads and inspect links from the keyboard. Print a cheat sheet or try the demo.',
    ogTitle: 'One key per action.',
    ogScreen: 'reply',
  },
  performance: {
    path: '/performance',
    lastModified: '2026-10-28',
    label: 'Performance',
    title: 'Performance: small footprint, measured speed',
    description: 'Telex with 100,000 messages: real desktop startup, search, navigation and whole-app memory measurements, with comparison data and a repeatable method.',
    ogTitle: 'Light on your PC. Quick through your inbox.',
    ogScreen: 'filter',
  },
  screenshots: {
    path: '/screenshots',
    lastModified: '2026-12-02',
    label: 'Screenshots',
    title: 'Screenshots in light and dark',
    description:
      'See Telex in light and dark: saved searches, rule previews, link inspection, expandable threads, five toolbar layouts, compose and settings.',
    ogTitle: 'A closer look.',
    ogScreen: 'toolbar-layouts',
  },
  accessibility: {
    path: '/accessibility',
    lastModified: '2026-10-28',
    label: 'Accessibility',
    title: 'Accessibility: fourteen themes, all WCAG 2.2',
    description:
      'Fourteen measured themes, accent colors, six fonts and text up to 200%. AA contrast, two AAA themes, keyboard access and nine languages.',
    ogTitle: 'Readable in every theme.',
    ogScreen: 'settings',
  },
  download: {
    path: '/download',
    lastModified: '2026-12-12',
    label: 'Download',
    title: 'Download Telex for Windows and Linux',
    description:
      'Get the latest free Telex release for 64-bit Windows 10 and 11 or Linux. Choose an EXE, MSI, AppImage or .deb and check the download before installing.',
    ogTitle: 'Get Telex for Windows and Linux.',
    ogScreen: 'account',
  },
  changelog: {
    path: '/changelog',
    lastModified: '2026-11-18',
    label: 'Changelog',
    title: 'Changelog: what’s new in each version',
    description:
      'Every Telex release, including 0.9.24: a message set aside while you read other mail, and security updates. Notes and downloads.',
    ogTitle: 'What’s new in Telex.',
    ogScreen: 'saved-searches',
  },
  roadmap: {
    path: '/roadmap',
    lastModified: '2026-11-18',
    label: 'Roadmap',
    title: 'Roadmap: what’s done and what’s next',
    description:
      'Telex’s shipped features and limits: unread arrival markers, scam filtering, encrypted mail and security gates. Next: Microsoft and Google sign-in.',
    ogTitle: 'Early, and honest about it.',
    ogScreen: 'comfortable',
  },
  faq: {
    path: '/faq',
    lastModified: '2026-12-12',
    label: 'FAQ',
    title: 'Questions and answers',
    description:
      'Telex answers: which providers work, Gmail and Outlook.com, moving from Thunderbird or Outlook, spam and scam checks, privacy, backups and updates.',
    ogTitle: 'Questions and answers.',
    ogScreen: 'images',
  },
  about: {
    path: '/about',
    lastModified: '2026-11-18',
    label: 'About',
    title: 'About: a mail client built like a tool',
    description:
      'Why Telex is dense, keyboard-first and local: reusable searches, rules you can preview, readable layouts and offline mail inspection. Built in Rust.',
    ogTitle: 'A mail client built like a tool.',
    ogScreen: 'reply',
  },
  history: {
    path: '/history',
    lastModified: '2026-10-15',
    label: 'Telex & email history',
    title: 'Telex, email and the history of written messages',
    description:
      'Explore telex and email history, try real paper-tape encoding, and play Night Shift: a telegram dispatch game in an illustrated nighttime office.',
    ogTitle: 'Before the inbox, there was telex.',
    ogScreen: 'inbox',
    ogImage: '/history/teleprinter.webp',
    ogAlt: 'An illustrated mechanical teleprinter with black keys, a paper roll and punched tape feeding out of its left side.',
  },
  security: {
    path: '/security',
    lastModified: '2026-11-18',
    label: 'Privacy & security',
    title: 'Privacy & security: protections and evidence',
    description:
      'Inspect Telex’s local scam checks, link protections and release security gates: scans, native webview tests, parser fuzzing, source and current limits.',
    ogTitle: 'Privacy & security. Evidence you can inspect.',
    ogScreen: 'links',
    ogAlt: 'Telex showing a high scam-risk warning above an email posing as a subscription notice.',
  },
  privacy: {
    path: '/privacy',
    lastModified: '2026-10-28',
    label: 'Privacy',
    title: 'Privacy: what the app and website store and send',
    description:
      'Where Telex stores mail, saved searches and passwords; how offline scam checks work; when it goes online; and what the website and demo store.',
    ogTitle: 'What stays on your PC. What goes online.',
    ogScreen: 'images',
  },
  windows: {
    path: '/windows-email-client',
    lastModified: '2026-12-12',
    label: 'Email client for Windows',
    title: 'Free email client for Windows 10 and 11',
    description:
      'Telex is a free, fast email client for Windows 10 and 11: IMAP and POP3, offline search, rules, a local spam filter, tray icon and a small installer.',
    ogTitle: 'A fast email client for Windows.',
    ogScreen: 'preview-actions',
  },
  linux: {
    path: '/linux-email-client',
    lastModified: '2026-12-12',
    label: 'Email client for Linux',
    title: 'Email client for Linux: AppImage and .deb',
    description:
      'Free desktop mail client for Linux with IMAP, POP3 and offline search. Choose an AppImage or a .deb, set up your keyring and bring in old mail.',
    ogTitle: 'A fast email client for Linux.',
    ogScreen: 'appearance',
  },
  outlook: {
    path: '/outlook-alternative',
    lastModified: '2026-12-12',
    label: 'Coming from Outlook',
    title: 'Outlook alternative for IMAP and PST archives',
    description:
      'Try Telex with a password-based IMAP account or import a classic Outlook PST archive. See what happens to contacts, calendars, rules and Microsoft 365.',
    ogTitle: 'Coming from Outlook.',
    ogScreen: 'local',
  },
  thunderbird: {
    path: '/thunderbird-alternative',
    lastModified: '2026-12-12',
    label: 'Coming from Thunderbird',
    title: 'Thunderbird alternative: move in, keep your filters',
    description:
      'Try Telex alongside Thunderbird on Windows or Linux. Import Local Folders and supported filters, check account compatibility and compare measured memory.',
    ogTitle: 'Coming from Thunderbird.',
    ogScreen: 'rule-preview',
  },
  offlineSearch: {
    path: '/offline-email-search',
    lastModified: '2026-12-12',
    label: 'Offline email search',
    title: 'Offline email search and local archives',
    description:
      'Find downloaded mail across accounts, save a search, fetch older IMAP messages and decide what to keep on your PC. Includes queries you can try.',
    ogTitle: 'Find mail while you’re offline.',
    ogScreen: 'saved-searches',
  },
  license: {
    path: '/license',
    lastModified: '2026-10-28',
    label: 'License',
    title: 'License: free to use, all rights reserved',
    description:
      'Telex is free for personal and business use on any number of PCs. The code is public to read and review; all rights are reserved. Third-party notices.',
    ogTitle: 'Free to use. Public to read.',
    ogScreen: 'settings',
  },
} satisfies Record<string, PageInfo>;

export const nav: PageInfo[] = [pages.features, pages.demo, pages.performance, pages.keyboard, pages.accessibility, pages.changelog, pages.roadmap, pages.faq, { ...pages.history, label: 'History' }];

export type FooterLink = { path: string; label: string };

export const footerGroups: { title: string; items: FooterLink[] }[] = [
  { title: 'Product', items: [pages.features, pages.demo, pages.performance, pages.keyboard, pages.accessibility, pages.screenshots, pages.download] },
  { title: 'Project', items: [pages.changelog, pages.roadmap, pages.faq, pages.security, pages.about, pages.history] },
  {
    title: 'Switch to Telex',
    items: [
      { path: pages.windows.path, label: 'For Windows' },
      { path: pages.linux.path, label: 'For Linux' },
      { path: pages.outlook.path, label: 'From Outlook' },
      { path: pages.thunderbird.path, label: 'From Thunderbird' },
      pages.offlineSearch,
    ],
  },
  { title: 'Legal', items: [pages.privacy, pages.license, { path: '/privacy#cookies', label: 'Cookies' }] },
];
