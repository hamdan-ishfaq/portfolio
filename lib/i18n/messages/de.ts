import type { Messages } from './en';

export const de: Messages = {
  common: {
    cv: 'CV',
    downloadCv: 'Lebenslauf herunterladen',
    email: 'E-Mail',
    emailMe: 'E-Mail schreiben',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    sending: 'Wird gesendet…',
    submit: 'Absenden',
    cancel: 'Abbrechen',
    backHome: 'Zur Startseite',
    viewProjects: 'Projekte ansehen',
    language: 'Sprache',
    switchToEn: 'Auf Englisch wechseln',
    switchToDe: 'Auf Deutsch wechseln',
    switchToLight: 'Helles Design aktivieren',
    switchToDark: 'Dunkles Design aktivieren',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    skipToContent: 'Zum Hauptinhalt springen',
    present: 'Heute',
    started: 'Gestartet',
    more: 'weitere',
    ongoing: 'Laufend',
  },
  a11y: {
    mainNav: 'Hauptnavigation',
    mobileNav: 'Mobile Navigation',
    tabs: 'Abschnitts-Registerkarten',
    closeDialog: 'Dialog schließen',
    copyCode: 'Code kopieren',
    dismiss: 'Benachrichtigung schließen',
    experienceHighlights: 'Erfahrungspunkte',
    capabilities: 'Kompetenzen',
    credentials: 'Nachweise',
  },
  nav: {
    about: 'Über mich',
    skills: 'Kompetenzen',
    work: 'Projekte',
    experience: 'Erfahrung',
    certifications: 'Nachweise',
    contact: 'Kontakt',
  },
  search: {
    open: 'Website durchsuchen', // TODO(review DE)
    label: 'Suchen',
    placeholder: 'z. B. „Airflow“, „RAG“ oder „Power BI“', // TODO(review DE)
    results: 'Suchergebnisse',
    close: 'Schließen',
    empty:
      'Kein Treffer für „{query}“. Versuchen Sie eine Technologie, eine Firma oder ein Projekt.', // TODO(review DE)
    group: { action: 'Aktion', section: 'Abschnitt', role: 'Station', project: 'Projekt' }, // TODO(review DE)
  },
  about: {
    core: 'Ich arbeite vor allem mit {tools}.', // TODO(review DE)
    more: 'Werdegang, Kompetenzen und Nachweise', // TODO(review DE)
  },
  diagram: {
    aria: 'Zwei Ranglisten derselben Dokumente, eine nach Bedeutung und eine nach Stichwort, zusammengeführt und dann auf die besten drei neu sortiert', // TODO(review DE)
    dense: 'Nach Bedeutung', // TODO(review DE)
    lexical: 'Nach Stichwort', // TODO(review DE)
    fused: 'Vereint', // TODO(review DE)
    reranked: 'Neu sortiert', // TODO(review DE)
  },
  skills: {
    hint: 'Wählen Sie eine Kompetenz, um zu sehen, wo ich sie eingesetzt habe.', // TODO(review DE)
    usedIn: '{skill} kam zum Einsatz bei', // TODO(review DE)
  },
  hero: {
    seeWork: 'Projekte ansehen',
    evidenceAria: 'Benchmark-Ergebnisse für JurisGuard V2', // TODO(review DE)
    measured: 'Gemessen', // TODO(review DE)
    reference: 'Referenz', // TODO(review DE)
    readoutNote: 'Jeder Balken hat seine eigene Skala, daneben angegeben.', // TODO(review DE)
  },
  video: {
    play: 'Aufnahme abspielen', // TODO(review DE)
    pause: 'Aufnahme pausieren', // TODO(review DE)
    fullscreen: 'Im Vollbild mit Ton ansehen', // TODO(review DE)
  },
  field: {
    caption:
      'Embedding-Raum des Rechtskorpus. Die 8 Abschnitte, die Ihrem Cursor am nächsten sind, leuchten auf, so wie die Suche ihre Top 8 wählt.', // TODO(review DE)
    aria: 'Interaktive Punktwolke aus Dokumentabschnitten', // TODO(review DE)
  },
  experience: {
    rolesAria: 'Stationen',
    current: 'Aktuell',
    months: '{n} Mon.',
    openLab: 'P2P-Prozesslabor öffnen',
  },
  certifications: {
    verify: 'Nachweis anzeigen',
  },
  projects: {
    featured: 'Flaggschiff',
    caseStudy: 'Fallstudie',
    caseStudies: 'Fallstudien',
    more: 'Weitere Projekte', // TODO(review DE)
    viewCaseStudy: 'Fallstudie ansehen',
    inProgress: 'In Arbeit',
  },
  contact: {
    title: 'Sie suchen Verstärkung für Data oder AI Engineering?', // TODO(review DE)
    lead: 'Ich antworte auf jede Nachricht, die kein Spam ist, meist innerhalb von 48 Stunden.', // TODO(review DE)
    direct: 'Oder direkt erreichen',
    write: 'Nachricht schreiben', // TODO(review DE)
    copyEmail: 'E-Mail-Adresse kopieren', // TODO(review DE)
    emailCopied: 'E-Mail-Adresse kopiert', // TODO(review DE)
    name: 'Name',
    namePlaceholder: 'Ihr Name',
    email: 'E-Mail',
    emailPlaceholder: 'sie@unternehmen.de',
    company: 'Unternehmen (optional)',
    companyPlaceholder: 'Wo Sie arbeiten',
    message: 'Nachricht',
    messagePlaceholder: 'Rolle, Team und Zeitplan',
    send: 'Nachricht senden',
    success: 'Nachricht gesendet. Ich melde mich bald bei Ihnen.',
    rateLimited: 'Sie senden Nachrichten zu schnell. Bitte versuchen Sie es später erneut.',
    failed: 'Nachricht konnte nicht gesendet werden. Bitte erneut versuchen.',
    unexpected: 'Ein unerwarteter Fehler ist aufgetreten.',
    validation: {
      nameRequired: 'Name ist erforderlich',
      emailRequired: 'Gültige E-Mail ist erforderlich',
      messageMin: 'Nachricht muss mindestens 20 Zeichen haben',
    },
  },
  footer: {
    builtWith: 'Erstellt mit Next.js und Supabase.',
    top: 'Nach oben', // TODO(review DE)
  },
  connect: {
    open: 'Schnellkontakt öffnen',
    close: 'Schnellkontakt schließen',
    heading: 'Vernetzen wir uns',
    linkedin: 'Auf LinkedIn vernetzen',
    github: 'Code auf GitHub ansehen',
    email: 'E-Mail senden',
    cv: 'Lebenslauf herunterladen',
  },
  projectPage: {
    back: 'Alle Arbeiten', // TODO(review DE)
    next: 'Nächste Fallstudie', // TODO(review DE)
    results: 'Ergebnisse',
    limits: 'Grenzen', // TODO(review DE)
    stack: 'Technologien',
    getInTouch: 'Kontakt aufnehmen', // TODO(review DE)
    requestDemo: 'Live-Demo anfragen',
    liveDemo: 'Live-Demo',
    overview: 'Überblick',
    devlog: 'Devlog',
    discussion: 'Diskussion',
    status: 'Status',
    timeline: 'Zeitraum',
    noComments: 'Noch keine Kommentare.',
  },
  comments: {
    nameLabel: 'Ihr Name',
    contentLabel: 'Ihr Kommentar',
    namePlaceholder: 'Ihr Name',
    contentPlaceholder: 'Stellen Sie eine Frage oder hinterlassen Sie einen Kommentar…',
    post: 'Kommentar senden',
    submitting: 'Wird gesendet…',
    nameRequired: 'Bitte geben Sie Ihren Namen ein',
    contentMin: 'Kommentar muss mindestens 20 Zeichen haben',
    success: 'Kommentar zur Moderation eingereicht. Danke!',
    rateLimited: 'Zu viele Kommentare. Bitte später erneut versuchen.',
    failed: 'Kommentar konnte nicht gesendet werden. Bitte erneut versuchen.',
    unexpected: 'Ein unerwarteter Fehler ist aufgetreten.',
  },
  demoModal: {
    title: 'Live-Demo anfragen',
    lead: 'Ich biete derzeit Live-Walkthroughs von {project} für Engineering-Teams an. Füllen Sie das Formular aus, um einen Termin zu vereinbaren.',
    name: 'Name',
    namePlaceholder: 'Ihr Name',
    email: 'E-Mail',
    emailPlaceholder: 'sie@firma.de',
    message: 'Nachricht (optional)',
    messagePlaceholder: 'Bevorzugte Zeit, Teamgröße oder Fragen…',
    submit: 'Anfrage senden',
    submitting: 'Wird gesendet…',
    success: 'Demo-Anfrage erfolgreich gesendet!',
    rateLimited: 'Sie senden Anfragen zu schnell. Bitte später erneut versuchen.',
    invalid: 'Bitte Name und E-Mail prüfen und erneut versuchen.',
    failed: 'Anfrage konnte nicht gesendet werden. Bitte erneut versuchen.',
    validation: {
      nameRequired: 'Name ist erforderlich',
      emailRequired: 'Gültige E-Mail ist erforderlich',
    },
  },
  notFound: {
    code: '404',
    title: 'Diese Seite existiert nicht.',
    lead: 'Die gesuchte Seite ist nicht verfügbar. Kehren Sie zum Portfolio zurück oder sehen Sie sich die Projekte an.',
  },
  error: {
    title: 'Etwas ist schiefgelaufen.',
    body: 'Beim Laden dieser Seite ist ein unerwarteter Fehler aufgetreten. Sie können es erneut versuchen oder zur Startseite zurückkehren.',
    retry: 'Erneut versuchen',
    home: 'Zur Startseite',
  },
  admin: {
    console: 'Admin-Konsole',
    consoleBefore: 'Admin',
    consoleAccent: 'Konsole',
    subtitle: 'Portfolio-CMS',
    menu: 'Menü',
    dashboard: 'Dashboard',
    projects: 'Projekte',
    comments: 'Kommentare',
    timeline: 'Zeitleiste',
    inbox: 'Posteingang',
    cvUpload: 'Lebenslauf',
    settings: 'Einstellungen',
    viewSite: 'Live-Seite öffnen',
    logout: 'Abmelden',
    signingOut: 'Abmeldung…',
    loginTitle: 'Admin-Zugang',
    loginLead: 'Melden Sie sich an, um Ihr Portfolio zu verwalten.',
    signIn: 'Anmelden',
    signingIn: 'Anmeldung…',
    password: 'Passwort',
    secureNote: 'Portfolio-Admin · sichere Sitzung',
    overview: 'Überblick',
    overviewLead: 'Das passiert heute mit Ihrem Portfolio.',
    newProject: 'Neues Projekt',
    demoRequests: 'Demo-Anfragen',
  },
};
