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
    more: 'Alle Kenntnisse und Nachweise', // TODO(review DE)
    usedAt: 'Eingesetzt bei', // TODO(review DE)
  },
  diagram: {
    caption:
      'So sucht HERMES, an erfundenen Dokumenten gezeigt: Es sortiert sie zweimal, vereint beide Ranglisten, und ein zweites Modell wählt die besten drei.', // TODO(review DE)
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
  video: {
    play: 'Aufnahme abspielen', // TODO(review DE)
    pause: 'Aufnahme pausieren', // TODO(review DE)
    fullscreen: 'Im Vollbild mit Ton ansehen', // TODO(review DE)
  },
  piles: {
    group: 'Wie die Verträge geprüft wurden', // TODO(review DE)
    score: '{n} von 1.000 Prüfungen richtig.', // TODO(review DE)
    agentName: 'JurisGuard', // TODO(review DE)
    openingName: 'Nur der Anfang', // TODO(review DE)
    missingName: 'Immer „fehlt“', // TODO(review DE)
    agent:
      'JurisGuard durchsucht für jede Klausel den ganzen Vertrag. Die roten Quadrate sind die falschen Prüfungen.', // TODO(review DE)
    opening:
      'Dasselbe Modell liest nur die ersten 9.000 Zeichen jedes Vertrags. Klauseln, die später kommen, entgehen ihm.', // TODO(review DE)
    missing:
      'Ganz ohne Modell: Jede Klausel gilt als fehlend. Ein brauchbares System muss das übertreffen.', // TODO(review DE)
    table: 'Richtige Antworten bei 100 Verträgen, je Klausel und Methode', // TODO(review DE)
    clause: 'Klausel', // TODO(review DE)
  },
  loads: {
    group: 'Schritte der Auswahl', // TODO(review DE)
    allName: 'Alle Frachten', // TODO(review DE)
    trailerName: 'Passender Auflieger', // TODO(review DE)
    hoursName: 'Lenkzeit', // TODO(review DE)
    pairName: 'Bestes Paar', // TODO(review DE)
    all: '58 Frachten in der Demo-Börse, für einen Lkw in Dallas.', // TODO(review DE)
    trailer: '{n} Frachten bleiben übrig. Die anderen brauchen einen anderen Auflieger.', // TODO(review DE)
    hours: '{n} Frachten bleiben übrig. Die anderen passen nicht in die 14 erlaubten Stunden.', // TODO(review DE)
    pair: 'Mit einer Fracht nach Houston und mit einer anderen zurück bringt nach Kraftstoff {pair} pro Stunde. Die beste Einzelfracht bringt {single}. Die Frachten sind synthetisch, und dieses Paar habe ich zum Testen der Suche eingebaut.', // TODO(review DE)
    boardPile: 'In der Börse', // TODO(review DE)
    trailerPile: 'Anderer Auflieger', // TODO(review DE)
    hoursPile: 'Zu viele Stunden', // TODO(review DE)
    pairPile: 'Bestes Paar', // TODO(review DE)
  },
  // TODO(review DE)
  matches: {
    group: 'Art des Rechnungsabgleichs',
    allName: 'Alle',
    beforeName: 'Rechnung zuerst',
    afterName: 'Ware zuerst',
    consignmentName: 'Konsignation',
    items: '{n} Bestellpositionen.',
    allNote: 'Jede hat einen Status. Eine Ausnahme wurde gesperrt oder zu früh bezahlt.',
    beforeNote: 'Die Rechnung darf vor der Ware kommen. Hier liegen die meisten Ausnahmen.',
    afterNote:
      'Die Rechnung muss auf die Ware warten. Ein Drittel war am Ende des Protokolls noch offen.',
    consignmentNote:
      'Die Ware gehört bis zum Verbrauch dem Lieferanten. Die Regeln fanden keine Ausnahmen.',
    clean: 'Passend',
    exception: 'Ausnahme',
    open: 'Noch offen',
    deleted: 'Ohne Abgleich geschlossen',
  },
  experience: {
    openLab: 'Den SAP-Prozess durchlaufen', // TODO(review DE)
    project: 'Mehr zur Absatzanalyse', // TODO(review DE)
    tools: 'Werkzeuge', // TODO(review DE)
  },
  // TODO(review DE)
  sap: {
    title: 'Einkauf und Verkauf in SAP',
    steps: 'Schritte',
    buy: 'Einkauf',
    sell: 'Verkauf',
    needs: 'Setzt voraus:',
    and: 'und',
    priceGroup: 'Preis auf der Rechnung',
    agrees: 'Preis stimmt',
    high: 'Preis zu hoch',
    quantity: 'Menge',
    price: 'Preis, PKR',
    col: { po: 'Bestellt', gr: 'Ware', iv: 'Rechnung' },
    cleared: 'Alle drei stimmen überein. Die Rechnung kann bezahlt werden.',
    blocked:
      'Die Rechnung verlangt 100 PKR mehr je Sack. Sie ist zur Zahlung gesperrt, bis das geklärt ist.',
    waiting: 'Nicht bezahlt. Die Rechnung ist gesperrt, weil ihr Preis über der Bestellung liegt.',
    transaction: 'SAP-Transaktion {code}. Beispieldaten.',
    realTitle: 'In einem echten Unternehmen',
    realNote:
      'Aus 251.734 Bestellpositionen eines öffentlichen Protokolls, ausgewertet in DocFlow.',
    realLink: 'Mehr zu DocFlow',
    progress: '{n} von {total}',
    back: 'Zurück',
    next: 'Weiter',
    done: 'Fertig',
  },
  certifications: {
    verify: 'Nachweis anzeigen',
  },
  toys: {
    hint: 'Unordnung rein, saubere Daten raus. Tippen oder ziehen.',
    laptop:
      'Ein Laptop, der lose Datenkacheln zu einem Diagramm sortiert und eine fehlerhafte weglässt. Drücken zum Mischen oder Sortieren, Pfeiltasten drehen ihn.',
    contract:
      'Ein Vertrag mit einer fehlenden Klausel in Rot. Drücken zum Auffächern, Pfeiltasten drehen ihn.',
    match: 'Bestellung, Wareneingang und Rechnung. Drücken gleicht sie ab, Pfeiltasten drehen sie.',
    truck: 'Ein Lkw mit zwei Frachten. Drücken tauscht die Frachten, Pfeiltasten drehen ihn.',
    envelope: 'Ein Briefumschlag. Drücken zum Öffnen, Pfeiltasten drehen ihn.',
  },
  projects: {
    more: 'Weitere Projekte', // TODO(review DE)
    viewCaseStudy: 'Fallstudie lesen', // TODO(review DE)
    opening: 'Wird geöffnet …', // TODO(review DE)
    liveDemo: 'Live-Demo ausprobieren', // TODO(review DE)
    demoNote: 'Der erste Aufruf kann eine Minute dauern.', // TODO(review DE)
    code: 'Code ansehen', // TODO(review DE)
    private: 'Code ist privat', // TODO(review DE)
  },
  contact: {
    title: 'Sie suchen Verstärkung für Data oder AI Engineering?', // TODO(review DE)
    lead: 'Erzählen Sie mir von der Rolle. Ich antworte meist innerhalb von 48 Stunden.', // TODO(review DE)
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
    success: 'Nachricht gesendet. Ich antworte per E-Mail.', // TODO(review DE)
    rateLimited: 'Sie senden Nachrichten zu schnell. Bitte versuchen Sie es später erneut.',
    failed: 'Ihre Nachricht wurde nicht gesendet. Bitte schreiben Sie an {email}.', // TODO(review DE)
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
    back: 'Alle Projekte', // TODO(review DE)
    next: 'Nächstes Projekt', // TODO(review DE)
    proof: 'Quellen', // TODO(review DE)
    stack: 'Gebaut mit', // TODO(review DE)
    recording: 'Aufnahme', // TODO(review DE)
    codeOnGithub: 'Code auf GitHub', // TODO(review DE)
    getInTouch: 'E-Mail schreiben', // TODO(review DE)
    requestDemo: 'Vorführung anfragen', // TODO(review DE)
    writeUp: 'Überblick', // TODO(review DE)
    devlog: 'Entwicklungstagebuch', // TODO(review DE)
    discussion: 'Kommentare', // TODO(review DE)
    noComments: 'Noch keine Kommentare.', // TODO(review DE)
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
