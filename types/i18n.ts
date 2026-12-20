export type Locale = 'en' | 'es' | 'fil' | 'de' | 'fr' | 'nl' | 'ja' | 'ko' | 'zh';

export interface LanguageOption {
  code: Locale;
  label: string;
  englishName: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', englishName: 'English' },
  { code: 'es', label: 'Español', englishName: 'Spanish' },
  { code: 'fil', label: 'Filipino', englishName: 'Filipino' },
  { code: 'de', label: 'Deutsch', englishName: 'German' },
  { code: 'fr', label: 'Français', englishName: 'French' },
  { code: 'nl', label: 'Nederlands', englishName: 'Dutch' },
  { code: 'ja', label: '日本語', englishName: 'Japanese' },
  { code: 'ko', label: '한국어', englishName: 'Korean' },
  { code: 'zh', label: '中文', englishName: 'Chinese (Simplified)' },
];

export interface TranslationSchema {
  nav: {
    brandName: string;
    about: string;
    experience: string;
    skills: string;
    projects: string;
    education: string;
    contact: string;
    getInTouch: string;
  };
  hero: {
    availabilityBadge: string;
    greeting: string;
    name: string;
    role: string;
    role1: string;
    role2: string;
    metric1Val: string;
    metric1Label: string;
    metric2Val: string;
    metric2Label: string;
    metric3Val: string;
    metric3Label: string;
    metric4Val: string;
    metric4Label: string;
    tagline: string;
    location: string;
    company: string;
    degree: string;
    btnExploreExperience: string;
    btnReviewCV: string;
    consoleOverviewTab: string;
    consoleStackTab: string;
    consoleLeadershipTab: string;
    consoleAiTab: string;
    consoleOverviewHeader: string;
    consolePrimaryRoleLabel: string;
    consolePrimaryRoleVal: string;
    consoleCoreSpecLabel: string;
    consoleCoreSpecVal: string;
    consoleLeadershipLabel: string;
    consoleLeadershipVal: string;
    consoleStackHeader: string;
    consoleLeadershipHeader: string;
    consoleEvalVal: string;
    consoleMentorshipVal: string;
    consoleAgileVal: string;
    consoleAiHeader: string;
    consoleImpactVal: string;
    consoleStatus: string;
    consoleFilename: string;
    consoleInteractive: string;
  };
  experience: {
    badge: string;
    title: string;
    subtitle: string;
    present: string;
    keyResponsibilities: string;
    techAndTools: string;
    techStack: string;
    itemsCount: string;
    toolsCount: string;
    showAllItems: string;
    showAllTools: string;
    showLess: string;
  };
  skills: {
    badge: string;
    title: string;
    subtitle: string;
    allSkills: string;
    filterLabel: string;
    skillsCount: string;
    showAll: string;
  };
  projects: {
    badge: string;
    title: string;
    subtitle: string;
    liveSite: string;
    database: string;
    highlights: string;
    visitLiveSite: string;
    techStack: string;
    statusProduction: string;
    statusBeta: string;
    statusActiveDev: string;
    statusPaused: string;
    tagEnterprise: string;
    tagSaas: string;
    tagAi: string;
  };
  education: {
    badge: string;
    title: string;
    subtitle: string;
    formalEducation: string;
    honors: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    mobileLabel: string;
    viberActive: string;
    locationLabel: string;
    locationValue: string;
    formTitle: string;
    nameField: string;
    namePlaceholder: string;
    emailField: string;
    emailPlaceholder: string;
    subjectField: string;
    subjectPlaceholder: string;
    messageField: string;
    messagePlaceholder: string;
    btnSend: string;
    successMessage: string;
    sendFailed: string;
    copy: string;
    copyEmail: string;
    copyViber: string;
    fieldRequired: string;
    emailInvalid: string;
    sending: string;
    sendAnother: string;
    editorLoading: string;
    attachmentRemove: string;
    attachmentTooMany: string;
    attachmentUnsupported: string;
    attachmentTooLarge: string;
    messageTooLarge: string;
    copiedClipboard: string;
    copiedViber: string;
    openingMailClient: string;
    mailClientSubtext: string;
    sendEmailTo: string;
    attachmentLabel: string;
    attachmentPlaceholder: string;
    attachmentMax: string;
  };
  cvModal: {
    title: string;
    verifiedPdf: string;
    mobileNotice: string;
    downloadBtn: string;
    shareBtn: string;
    openNewTab: string;
    copyLinkSuccess: string;
    closeBtn: string;
  };
  site: {
    title: string;
    subtitle: string;
    languages: string;
    appearance: string;
    light: string;
    dark: string;
    appearanceText: string;
    accessible: string;
    accessibleText: string;
    fast: string;
    fastText: string;
  };
  footer: {
    rights: string;
    backToTop: string;
    wcagBadge: string;
    visits: string;
    techNote: string;
  };
  seo: {
    title: string;
  };
  notFound: {
    title: string;
    text: string;
    home: string;
  };
  a11y: {
    skipToContent: string;
    homepage: string;
    mainNav: string;
    footerNav: string;
    openMenu: string;
    closeMenu: string;
    selectLanguage: string;
    switchToDark: string;
    switchToLight: string;
    careerTimeline: string;
    pauseAnimations: string;
    playAnimations: string;
  };
  editor: {
    toolbar: string;
    bold: string;
    italic: string;
    strike: string;
    code: string;
    heading: string;
    bulletList: string;
    numberedList: string;
    quote: string;
    divider: string;
    link: string;
    image: string;
    clearFormatting: string;
    undo: string;
    redo: string;
    linkPrompt: string;
    imagePrompt: string;
  };
}
