// All texts of lernapps.net/apps/ (German). Templates contain no copy of their own.
// The pages follow the experiences of the platform design (https://lernapps.net/docs/platform-design/, D7):
//   x-app-in-minutes      a teacher taking over a class at short notice: find, see it may be used, bring it to class, thank
//   x-child-struggles     a parent whose child struggles with a topic: find, start right away, come back, thank
//   x-list-and-hear-back  a creator: list the app in minutes, hear that it helped
// Language: plain German (ISO 24495-1): short sentences, active voice, no jargon, "du".
// Grades as people write them: runs of three or more as a range, the rest listed; [5, 7, 8, 9] → "5 und 7 bis 9".
function gradeList(grades, to, and) {
  const parts = [];
  for (let i = 0; i < grades.length; ) {
    let j = i;
    while (j + 1 < grades.length && grades[j + 1] === grades[j] + 1) j++;
    if (j - i >= 2) parts.push(`${grades[i]} ${to} ${grades[j]}`);
    else for (let k = i; k <= j; k++) parts.push(String(grades[k]));
    i = j + 1;
  }
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} ${and} ${parts.at(-1)}` : parts[0];
}

const de = {
  meta: {
    siteName: "lernapps.net",
  },

  // Words for the data of an entry.
  grades: {
    one: (g) => `Klasse ${g}`,
    two: (a, b) => `Klasse ${a} und ${b}`,
    range: (a, b) => `Klasse ${a} bis ${b}`,
  },

  // ── Finden (x-app-in-minutes, x-child-struggles: s-finding, t-find-app) ─────────────
  find: {
    title: "Lern-Apps finden · lernapps.net",
    description:
      "Finde eine Lern-App für deine nächste Stunde oder für heute Abend: kostenlos, ohne Anmeldung, sofort startklar.",
    headline: "Eine Lern-App für deine nächste Stunde",
    lead: "Kostenlos, ohne Anmeldung, sofort startklar. Such nach einem Thema oder wähle ein Fach.",
    parents: "Morgen ist eine Arbeit? Dein Kind kann heute Abend am Küchentisch sofort loslegen.",
    form: {
      label: "Suche",
      query: "Thema",
      queryPlaceholder: "z. B. Prozent oder Baumdiagramm",
    },
    count: { none: "Keine App gefunden", one: "1 App", many: (n) => `${n} Apps` },
    matched: "Passende Seiten:",
    // The start (lernapps/apps#1298): a tile per subject with apps, then the shared tile for the others. Without JS all apps
    // follow under "all".
    subjects: {
      headline: "Oder wähle ein Fach",
      apps: (n) => (n === 1 ? "1 App" : `${n} Apps`),
      buildTile: { title: "Für andere Fächer bauen", body: "Dein Fach fehlt? Bau die erste App." },
      all: (n) => `Alle ${n} Apps`,
    },
    // With a search (two letters or more) the tiles give way to the results by subject (assets/finden.js).
    results: {
      count: (n, subjects) => `${n === 1 ? "1 App" : `${n} Apps`} in ${subjects === 1 ? "1 Fach" : `${subjects} Fächern`}`,
      hits: (n) => (n === 1 ? "1 Treffer" : `${n} Treffer`),
      toSubject: (subject) => `Alle Apps in ${subject}`,
      more: (n, subject) => `${n} weitere Treffer in ${subject}`,
      matchedBlocks: "Passende Bausteine:",
      and: (n) => `und ${n} weitere`,
    },
    // What was searched, in words, for the box without a match and the page /build/. Filled in by the scripts
    // (assets/finden.js, assets/bauen.js); {v} is the value. Parts that are not set are left out.
    searched: { topic: "zu „{v}“", subject: "in {v}", grade: "für Klasse {v}" },
    // No match: say honestly why so much is missing, and show the way to build it (x-child-struggles, s-finding).
    empty: {
      headline: "Dazu gibt es noch keine App. Noch nicht.",
      headlineSearched: "{suche} gibt es noch keine App. Noch nicht.",
      body: [
        "Hinter lernapps.net steht keine Firma und keine Redaktion. Jede App hier hat ein Mensch gebaut, dem gute digitale Bildung wichtig ist. Darum fehlt noch vieles, und manche Klassen kommen kaum vor.",
        "Das Gute daran: Den Stoff kennt dein KI-Assistent schon. Du weißt, was Lernende in dieser Klasse brauchen. Zusammen baut ihr die App, und dann findet sie hier jede und jeder. Programmieren musst du dafür nicht.",
      ],
      build: "Selbst eine App bauen",
      // A search without a match also leads to the learning map: what a subject holds and where an app is still missing.
      maps: "Auf der Lernlandkarte siehst du, was zu einem Fach gehört und wo noch eine App fehlt.",
      mapsLink: "Zur Lernlandkarte",
    },
    // Building is for the catalog; whoever only wants to practise for a test with their own material goes to /practice/.
    practice: "Du willst nur für eine Arbeit mit deinem eigenen Material üben?",
    practiceLink: "Dann schau bei Üben",
    // With a search and matches: one line under the count, always on the first screen.
    hint: { text: "Nichts Passendes dabei?", link: "Bau dir selbst eine" },
    // Under the results, always: whoever finds nothing fitting can build the app themselves.
    build: {
      headline: "Nichts Passendes dabei?",
      body: "Hier schreibt keine Redaktion, hier bauen Menschen wie du. Was fehlt, kannst du selbst bauen. Dann finden es auch alle anderen, die danach suchen.",
      link: "Selbst eine App bauen",
    },
    trust: {
      headline: "Welche Apps hier stehen",
      body:
        "Hier stehen nur Apps, die im Browser laufen, ohne Anmeldung und ohne Installation. Sie sind kostenlos, ohne Werbung und sammeln nichts heimlich. Darum kannst du sie einsetzen, ohne lange zu prüfen.",
      link: "Was wir genau verlangen",
      whoHeadline: "Wer hinter lernapps.net steht",
      who: "Kein Unternehmen, sondern Menschen, denen digitale Bildung wichtig ist. Lehrkräfte, Eltern und andere bauen die Apps und stellen sie hier allen zur Verfügung. Wir verdienen nichts an dir und deinen Daten. Darum gibt es hier keine Werbung und kein Konto.",
    },
    cardLink: (title) => `Mehr zu ${title}`,
    start: "Loslegen",
    details: "Details, Eignung & QR-Code",
    // The series of an app (entry field series): "Millbrook 2/6", spoken "Serie Millbrook, App 2 von 6".
    seriesMark: (index, of) => `${index}/${of}`,
    seriesSpoken: (title, index, of) => `Serie ${title}, App ${index} von ${of}`,
    // Where an app stands in its subject (lernapps/apps#1297): the locator (strands × grade bands) and the line below the
    // summary. A cell is light for 1 to 3 building blocks of the app, strong for 4 or more.
    place: {
      alt: (parts) => `Lage im Fach: ${parts.join("; ")}`,
      altStrand: (strand, bands) => `${strand}, ${bands.join(", ")}`,
      altBand: (band, n) => `${band}: ${n === 1 ? "1 Baustein" : `${n} Bausteine`}`,
      count: (n, total) => `${n} von ${total} Bausteinen im Strang`,
      unit: (n, strands) => `${n} ${n === 1 ? "Baustein" : "Bausteine"} in ${strands} Strängen:`,
      more: (n) => `und ${n} weitere`,
      and: "und",
      legend: "Wie auf der Lernlandkarte: Stränge von links nach rechts, Klassen von oben nach unten. Hell: 1 bis 3 Bausteine der App, dunkel: 4 oder mehr.",
      linkLabel: (alt) => `${alt}. Zur Lernlandkarte`,
    },
    // The link to the learning map above the results when a subject is chosen.
    mapLink: (subject) => `${subject} auf der Lernlandkarte ansehen`,
  },

  // ── Fachseite (lernapps/apps#1298): /subject/<id>/ ─────────────────────────────────
  subject: {
    title: (subject) => `${subject}: Lern-Apps · lernapps.net`,
    description: (subject) => `Lern-Apps für ${subject}, geordnet nach den Bereichen der Lernlandkarte: kostenlos, ohne Anmeldung, sofort startklar.`,
    back: "Alle Fächer",
    lead: (subject) => `Was du in ${subject} lernst und welche App dabei hilft.`,
    searchLabel: (subject) => `In ${subject} suchen`,
    searchPlaceholder: "z. B. Gleichung",
    view: { label: "Ansicht", apps: "Apps", map: "Lernlandkarte" },
    bands: { label: "Klasse", all: "Alle Klassen" },
    series: {
      headline: (subject) => `Serien in ${subject}`,
      apps: (n) => `${n} Apps`,
      only: "Nur diese Serie",
      all: "Alle Apps zeigen",
    },
    count: { none: "Keine App gefunden", many: (n, total) => `${n} von ${total} Apps` },
    groups: {
      units: "Themen-Einheiten über mehrere Bereiche",
      unitsStrands: "Bereiche:",
      none: "Ohne Platz auf der Lernlandkarte",
      apps: (n) => (n === 1 ? "1 App" : `${n} Apps`),
      strandMap: (strand) => `${strand} auf der Lernlandkarte`,
    },
    // The line on a card: "5 Bausteine in Klasse 5/6: a, b, c und 2 weitere"; without a band chosen the line of the page.
    inBand: {
      one: "1 Baustein in {band}:",
      many: "{n} Bausteine in {band}:",
      blocks: (n) => (n === 1 ? "1 Baustein:" : `${n} Bausteine:`),
    },
    map: {
      gaps: (n) => (n === 1 ? "Für 1 Baustein des Fachs gibt es noch keine App." : `Für ${n} Bausteine des Fachs gibt es noch keine App.`),
      gapsLink: "Lücken auf der Lernlandkarte ansehen",
      draft: (subject) => `Die Lernlandkarte für ${subject} ist ein Entwurf. Du unterrichtest das Fach? Sieh sie durch und sag uns, was fehlt oder falsch ist.`,
      draftLink: "Zur Lernlandkarte",
      all: (n, subject) => `Alle ${n} Bausteine von ${subject} auf der Lernlandkarte: was zum Fach gehört, was worauf aufbaut und wo noch eine App fehlt. Für Lehrkräfte und alle, die Apps bauen.`,
      allLink: "Zur Lernlandkarte",
    },
  },

  // ── App-Seite (x-app-in-minutes: s-fitness-clarity … t-thank-creator-adult, t-give-feedback) ──
  app: {
    title: (name) => `${name} · lernapps.net`,
    by: "Gebaut von",
    open: "Loslegen",
    openHint: "Öffnet sich in einem neuen Tab. Diese Seite bleibt offen.",

    topics: {
      headline: "Direkt zu einem Thema",
      body: "Jeder Link führt genau zu diesem Thema in der App.",
    },

    fitness: {
      headline: "Darfst du sie einsetzen?",
      lead: "Das Wichtigste auf einen Blick:",
      account: "Ohne Anmeldung: Niemand braucht ein Konto.",
      install: "Ohne Installation: Die App läuft im Browser, auf jedem Gerät.",
      free: "Kostenlos und ohne Werbung.",
      storage: {
        none: "Die App speichert nichts.",
        device: "Was man eingibt, bleibt auf dem Gerät. Die App merkt sich höchstens den Lernstand im Browser.",
      },
      thirdParty: {
        none: "Keine Verbindung zu fremden Servern.",
        "on-click": (note) => `Fremde Server nur nach einem Klick. ${note}`,
      },
      unchecked:
        "Die App wurde geprüft: Bei der Aufnahme hat eine automatische Prüfung diese Angaben mit der App verglichen.",
      checked: "lernapps.net hat diese Angaben automatisch geprüft.",
      // The entry's limits: what the app does not offer of the platform's rules (WCAG 2.1 AA, usable at 360 px).
      limits: "Das bietet die App nicht:",
    },

    bring: {
      headline: "So kommt die App in deine Klasse",
      linkLabel: "Link für deine Klasse",
      copy: "Link kopieren",
      copied: "Kopiert",
      qrLabel: "Zum Scannen mit Tablets oder Handys",
      qrAlt: (name) => `QR-Code für ${name}`,
      tips: [
        "Am Beamer: App öffnen und auf Vollbild schalten.",
        "Auf den Geräten der Klasse: Link teilen oder QR-Code zeigen.",
        "Zu Hause: Schick deinem Kind den Link. Es braucht kein Konto.",
      ],
    },

    // The thank-you is a step of its own in every journey (D7). For the MVP it goes as a prepared e-mail
    // (mailto, no server); counting with one click comes later. Explained right where the click happens.
    thanks: {
      headline: "Hat die App geholfen?",
      body: (creator) =>
        `lernapps.net ist kostenlos. Dein Danke geht an ${creator}. Es zeigt, dass die App hilft. Und es hält lernapps.net am Leben.`,
      how: "Ein Klick öffnet dein E-Mail-Programm mit einer fertigen Nachricht. Du musst sie nur noch abschicken.",
      thank: "Danke sagen",
      usedHeadline: "Wo hast du sie genutzt?",
      used: [
        { key: "unterricht", label: "Im Unterricht" },
        { key: "zuhause", label: "Zu Hause" },
      ],
      feedbackHeadline: "Wie lief es?",
      // Feedback straight to the creator, as an issue in the app's repository (only for a source on GitHub).
      issue: (creator) => `Du hast ein GitHub-Konto? Dann schreib es direkt an ${creator}:`,
      issueLink: "Issue anlegen",
      issueTitle: (app) => `Rückmeldung zu „${app}“`,
      issueBody: (page) => `App: ${page}\n\nWas ist dir aufgefallen?\n`,
      feedback: [
        { key: "gut", label: "Hat gut gepasst" },
        { key: "zu-schwer", label: "War zu schwer" },
        { key: "zu-leicht", label: "War zu leicht" },
        { key: "technik", label: "Hat technisch gehakt" },
        { key: "fehler", label: "Fehler im Inhalt" },
      ],
      opened: "Danke! Schick die E-Mail ab, dann kommt sie an.",
      noMail: { before: "Kein E-Mail-Programm? Schreib einfach an", thanks: "(Danke)", or: "oder", feedback: "(Rückmeldung)." },
      privacy:
        "Bis wir Klicks zählen, kommt dein Danke als E-Mail bei uns an. Dabei sehen wir deine E-Mail-Adresse. Wir nutzen sie nur dafür. Die Adressen liegen auf beimir.net, der Domain des Gründers.",
      privacyLink: "Mehr dazu",
      privacyHref: "/privacy/#de-danke",
      reminder: "Zurück aus der App? Sag Danke, wenn sie geholfen hat.",
      reminderLink: "Zum Danke",
    },

    // The prepared e-mails. The note says why it is an e-mail for now (D8 a-thanks-arrive-unexplained:
    // the platform explains the thanks itself, nobody else does).
    mail: {
      thanksSubject: (app) => `Danke für „${app}“`,
      thanksBody: (app, creator, page) =>
        `Danke für „${app}“!\n\n(Hier kannst du noch etwas dazuschreiben. Du musst aber nicht.)\n\n` +
        `App: ${page}\n\n` +
        `– Hinweis von lernapps.net –\nSpäter sagst du Danke mit einem Klick, ganz ohne E-Mail. Wir zählen es dann nur als Summe. ` +
        `Diese E-Mail hilft uns jetzt nur zu testen, ob das Danke ankommt. Wir geben dein Danke an ${creator} weiter.`,
      usedSubject: (app, where) => `Genutzt: ${where} – „${app}“`,
      feedbackSubject: (app, label) => `Rückmeldung zu „${app}“: ${label}`,
      feedbackBody: (line, page) =>
        `${line}\n\n(Wenn du magst: Was genau? Du musst aber nichts dazuschreiben.)\n\n` +
        `App: ${page}\n\n` +
        `– Hinweis von lernapps.net –\nSpäter gibst du Rückmeldung mit einem Klick, ganz ohne E-Mail. ` +
        `Diese E-Mail hilft uns jetzt nur zu testen, ob Rückmeldungen ankommen.`,
      wave: "Empfehlung:", // + the referral code, added by assets/app.js
    },

    creator: {
      headline: "Wer die App gebaut hat",
      source: "Quellcode ansehen",
      own: "Du hast selbst eine Lern-App veröffentlicht?",
      ownLink: "Trag sie ein",
    },
    back: "Alle Apps",
  },

  // ── Bauen: the creator's entry point to building an app with the tooling (site.tooling) ──────
  // A series of apps (lernapps/apps#1299): its page /series/<id>/ and the line on an app's page.
  series: {
    title: (name) => `Serie ${name}`,
    description: (name, count) => `Die ${count} Apps der Serie ${name} in der Reihenfolge, in der sie aufeinander aufbauen.`,
    back: "Alle Apps",
    appLine: (index, of) => `App ${index} von ${of}`,
    linkLabel: (title) => `Serie ${title}`,
    listHeadline: "Die Apps der Serie",
    intro: "Die Apps bauen aufeinander auf. Apps derselben Klasse kannst du auch in anderer Reihenfolge machen.",
    // The fixed text for teachers and parents: how the order comes about (always shown, with or without a concept).
    orderExplain:
      "Die Reihenfolge ergibt sich aus der Lernlandkarte: Eine App steht vor einer anderen, wenn mehr Bausteine der anderen auf ihr aufbauen als umgekehrt. Manche Apps sind voneinander unabhängig. Dann ist die Zahl nur ein Vorschlag.",
    orderFixed: "Die Reihenfolge hat die Serie selbst festgelegt; sie ergibt sich nicht aus der Lernlandkarte.",
    filterLabel: "Nach Klasse filtern",
    allGrades: "Alle Klassen",
    shown: (shown, all) => `${shown} von ${all} Apps`,
    start: "Loslegen",
    details: "Details",
    from: "Von hier kommst du",
    fromHint: "Die markierte App hast du gerade abgeschlossen.",
    conceptSummary: "Für Lehrkräfte und Eltern: das Konzept der Serie und ihre Reihenfolge",
    orderSummary: "Für Lehrkräfte und Eltern: wie die Reihenfolge entsteht",
    appLabel: (title) => `Mehr zu ${title}`,
  },
  build: {
    title: "App bauen · lernapps.net",
    description:
      "Bau eine Lern-App mit deinem KI-Assistenten, auch ohne Programmierkenntnisse. Er plant mit dir, baut die App und prüft sie.",
    headline: "Bau eine Lern-App\nmit deinem KI-Assistenten.",
    lead:
      "Programmieren musst du nicht. Du sagst, was die App lehren soll. Dein Assistent plant mit dir, baut die App und prüft sie.",
    // Coming from a search (?thema=&fach=&klasse=, assets/bauen.js): {suche} are the words of find.searched.
    searched: "Du suchst etwas {suche}? Dann bau es, für dich und alle, die danach suchen.",
    // Who brings what: so that building feels doable, without promising too much.
    give: {
      headline: "Wer was mitbringt",
      items: [
        { who: "you", title: "Du bringst mit", body: "Was deine Lernenden brauchen: welcher Stoff drankommt, wo es hakt, welche Beispiele sie kennen." },
        { who: "ki", title: "Die KI bringt mit", body: "Das Fachwissen und das Programmieren. Sie plant mit dir, baut die App und prüft sie." },
        { who: "la", title: "lernapps.net bringt mit", body: "Vorlagen, Regeln und Prüfungen, damit die App gut wird. Und den Weg, sie mit anderen zu teilen." },
      ],
    },
    // The way in four steps (build.njk, ol.flow): the first leads to a gap on the learning map (lernapps/apps#1298).
    steps: {
      headline: "So läuft es ab",
      items: [
        { who: "you", label: "Du", title: "Lücke finden", body: "Die Lernlandkarte zeigt, wozu es noch keine App gibt. Such dir einen Baustein aus.", link: "Lernlandkarte ansehen" },
        { who: "you", label: "Du", title: "Auftrag geben", body: "Kopiere den Auftrag von oben in deinen Assistenten." },
        { who: "team", label: "Du und die KI", title: "Plan bestätigen", body: "Der Assistent fragt, was die App lehren soll, und schreibt mit dir den Plan. Erst nach deinem Ja baut er." },
        { who: "you", label: "Du", title: "Eintragen", body: "Du veröffentlichst die App kostenlos über GitHub. Dein Assistent sagt dir, wo du klicken musst.", link: "So veröffentlichst du die App" },
      ],
    },
    // The side ways, folded away under one heading.
    more: {
      headline: "Andere Wege und mehr Hilfe",
      lead: "Der Weg oben reicht für die meisten. Hier steht, was du brauchst, wenn es bei dir anders ist.",
    },
    haveApp: "Du hast schon eine App?",
    haveAppLink: "Direkt zum Eintragen",
    start: {
      headline: "Sag deinem Assistenten:",
      body: "Du brauchst einen KI-Assistenten, der auf deinem Rechner Befehle ausführen darf. Kopier diesen Auftrag und gib ihn ihm.",
      label: "Auftrag für deinen Assistenten",
      // search: "" or " {suche}" (filled in by assets/bauen.js).
      prompt: (llms, command, search = "") =>
        `Bau mit mir eine Lern-App für lernapps.net${search}. Lies zuerst ${llms} und folge dem Schnellweg: Starte die App in einem neuen, leeren Ordner mit ${command} (für <name> ein kurzer Name ohne Leerzeichen). Frag mich dann, was die App lehren soll, und schreib mit mir den Plan. Erst wenn ich den Plan bestätigt habe, legst du die App an, wie der Plan es sagt.`,
      copy: "Auftrag kopieren",
      copied: "Kopiert",
      // Building is for the catalog; whoever wants to practise for a test with their own material goes to /practice/.
      practice: "Du willst für eine Arbeit mit deinem eigenen Material üben?",
      practiceLink: "Dann schau bei Üben",
    },
    codespaces: {
      headline: "Ohne Installation bauen",
      body: "Du hast keinen Assistenten auf deinem Rechner? Dann bau im Browser: in einem GitHub-Codespace, mit Claude oder ChatGPT darin.",
      link: "Mit Codespaces bauen",
    },
    which: {
      headline: "Welcher Assistent?",
      body: "Jeder Assistent geht, der Skills nutzen und Dateien ändern kann. Wir bauen selbst mit Claude Code. Auch ein sehr günstiges Modell baut schon gute Apps. Am meisten zählt aber, was du über dein Fach und deine Lernenden weißt.",
      link: "Welche Assistenten wir nutzen (auf Englisch)",
      linkLang: "en",
    },
    tools: {
      headline: "Was lernapps.net dir zum Bauen gibt",
      body: "Anleitungen, Vorlagen und Prüfungen helfen dir, leichter und schneller eine App zu bauen, die auch andere gut nutzen können. Dein Assistent nutzt sie von allein. Du kannst sie auch selbst nachlesen.",
      link: "Zu den Bauhilfen (auf Englisch)",
      linkLang: "en",
      github: "Du veröffentlichst deine App über GitHub: kostenlos, öffentlich und unter deiner eigenen Adresse. GitHub musst du nicht kennen. Die Werkzeuge erledigen das meiste, und dein Assistent sagt dir, wenn du etwas klicken musst.",
      githubLink: "Was GitHub ist und wofür wir es nutzen (auf Englisch)",
    },
    free: {
      headline: "Lieber frei bauen?",
      body: "Du kannst deine App auch ohne unsere Vorlagen bauen: von Hand, mit einem anderen Framework oder mit Werkzeugen wie Lovable oder bolt.new. Gib dem Werkzeug dann",
      rulesLink: "die Regeln von lernapps.net (auf Englisch)",
      rulesLang: "en",
      rules: "mit, zum Beispiel als Wissen für das Projekt. Sie gelten für jede App, egal womit du sie baust. Wichtig sind",
      criteriaLink: "die Bedingungen",
      check: "Trägst du sie ein, prüfen wir die veröffentlichte App wie jede andere.",
    },
    next: {
      headline: "Und dann: raus in die Welt",
      body: "Deine App kann für dich schon richtig gut sein. Die Welt erfährt von ihr aber erst, wenn du sie veröffentlichst!",
      enterLink: "So veröffentlichst du deine App",
    },
  },

  // ── Mit Codespaces bauen (Unterseite von /build/) ──────
  codespaces: {
    title: "Mit Codespaces bauen und üben · lernapps.net",
    description:
      "Bau eine Lern-App oder übe für einen Anlass im Browser, ohne etwas zu installieren: mit GitHub Codespaces und deinem KI-Assistenten Claude oder ChatGPT.",
    headline: "Mit Codespaces bauen und üben",
    lead:
      "Du musst nichts auf deinem Rechner installieren. Ein Codespace ist eine fertige Arbeitsumgebung im Browser. Dein KI-Assistent ist schon darin.",
    openCodespaces: "Zu deinen Codespaces",
    template: "Zur Vorlage auf GitHub",
    otherWay: "Lieber mit einem Assistenten auf deinem Rechner bauen?",
    needs: {
      lead: "Du brauchst:",
      headline: "Was du brauchst",
      items: [
        "Ein kostenloses GitHub-Konto.",
        "Ein Abo oder einen Schlüssel für einen KI-Assistenten: Claude (Claude Pro oder höher) oder ChatGPT (mit Codex).",
        "Die KI bezahlst du selbst. lernapps.net zahlt dafür nichts.",
      ],
    },
    overview: {
      headline: "So sieht dein Arbeitsplatz aus",
      body: "Sobald der Codespace geöffnet ist, siehst du ein Fenster wie dieses. Die roten Sprechblasen erklären die wichtigsten Teile.",
      alt:
        "Der Codespace im Browser: links die Dateien der App, in der Mitte die Anleitung, rechts die Anmeldung von Claude Code, unten das Terminal. Oben rechts im Editor stehen die Symbole für Claude und Codex.",
      parts: [
        { title: "Links:", body: "Hier erscheinen nach und nach die Dateien deiner App." },
        { title: "Oben rechts im Editor:", body: "Hier startest du deinen Assistenten: Claude oder Codex (ChatGPT)." },
        { title: "Rechts:", body: "Danach öffnet sich hier die Anmeldung. Manchmal gibt es damit Probleme. Wie du sie löst, steht weiter unten." },
        { title: "In der Mitte:", body: "Die Anleitung (README). Lies sie, wenigstens beim ersten Mal." },
        { title: "Unten:", body: "Das Terminal. Du brauchst es wahrscheinlich gar nicht und kannst es minimieren." },
      ],
    },
    screenshotsGerman: "Die Bilder sind deutsch, wie dein Codespace, wenn dein Browser auf Deutsch eingestellt ist. Klicke auf ein Bild, um es größer zu sehen.",
    steps: {
      headline: "So geht es",
      intro:
        "Du kannst hier zwei Dinge tun: eine App bauen und teilen, oder für einen Anlass üben, etwa eine Arbeit. Die Schritte sind dieselben, bis auf drei Stellen. Dort steht jeweils „Bauen“ oder „Üben“.",
      buildLabel: "Bauen:",
      practiceLabel: "Üben:",
      template:
        "Öffne die Vorlage auf GitHub (github.com/lernapps/start). Klicke auf „Use this template“ und dann auf „Create a new repository“. Gib einen kurzen Namen ein, zum Beispiel „bruchrechnen“. Das Repository gehört dir.",
      templateBuild: "Es wird das Repository deiner App und bleibt.",
      templatePractice: "Es ist nur dein Arbeitsplatz und kann danach weg.",
      start:
        "Öffne dein neues Repository. Klicke auf „Code“, dann auf „Codespaces“ und auf „Create codespace on main“. GitHub startet die Arbeitsumgebung. Das dauert etwa zwei Minuten.",
      trust:
        "Der Editor fragt, ob du den Autoren der Dateien in diesem Ordner vertraust. Klicke auf „Ordner vertrauen und fortfahren“. Ohne dieses Ja bleiben die Erweiterungen für Claude und Codex ausgeschaltet.",
      trustAlt: "Die Rückfrage „Vertrauen Sie den Autoren der Dateien in diesem Ordner?“ mit einem Pfeil auf den Knopf „Ordner vertrauen und fortfahren“.",
      signIn: "Melde dich bei deinem Assistenten an. Wie das geht, steht weiter unten:",
      describe:
        "Sag dem Assistenten, was du möchtest. Er legt alles in diesem Ordner an, nicht in einem Unterordner. Du bestätigst seinen Plan und die Zwischenstände.",
      describeBuild: "Welche App du bauen möchtest. Er fragt nach Thema, Klassenstufe und dem, was Lernende tun sollen.",
      describePractice: "Wofür du üben möchtest, zum Beispiel „für die Mathearbeit nächste Woche“. Gib ihm Fotos der Arbeitsblätter, dazu Fach, Klasse und was drankommt.",
      publish: "Am Ende prüft der Assistent die App.",
      publishBuild: "Er hilft dir, sie zu veröffentlichen.",
      publishBuildLink: "So veröffentlichst du deine App",
      publishPractice: "Er gibt dir die ZIP-Datei mit dem Ordner „src“. Reich sie im Formular ein und bekomm den Link zur App.",
      publishPracticeLink: "Einreichen, Schritt für Schritt",
    },
    claude: {
      headline: "Anmeldung bei Claude",
      body: "Klicke oben rechts im Editor auf das Symbol von Claude. Rechts öffnet sich ein Fenster. Wähle „Claude.ai Subscription“ und dann „Continue in browser“.",
      alt: "Das Fenster von Claude Code mit der Meldung „Continue in browser“, einem Feld mit der Adresse zum Anmelden und einem Knopf zum Kopieren der Adresse. Eine Sprechblase sagt, dass die Anmeldung beim ersten Öffnen wahrscheinlich nicht klappt.",
      error:
        "Beim ersten Öffnen klappt die Anmeldung wahrscheinlich nicht. Der Browser meldet dann, dass die Seite „localhost“ nicht erreichbar ist. Das ist im Codespace normal.",
      errorAlt: "Eine Browserseite mit der Meldung „Diese Seite ist leider nicht erreichbar. localhost hat die Verbindung verweigert“.",
      open:
        "Kopiere die Adresse aus dem Fenster von Claude (Knopf neben dem Feld). Füge sie noch einmal in einem neuen Tab ein. Dann geht die Anmeldung weiter. Zeigt die Seite einen Code, kopiere ihn und füge ihn im Fenster von Claude ein. Der Editor fragt manchmal, ob er die Webseite öffnen darf: Klicke auf „Öffnen“.",
      openAlt: "Die Rückfrage „Möchten Sie, dass Code die externe Website öffnet?“ mit einem Pfeil auf den Knopf „Öffnen“.",
    },
    chatgpt: {
      headline: "Anmeldung bei ChatGPT (Codex)",
      body: "Klicke oben rechts im Editor auf das Symbol von Codex. Wähle nicht „Mit ChatGPT anmelden“, sondern „Weitere Optionen“ und dann die Anmeldung per Gerätecode („Device Flow“). Sie zeigt dir einen Code, den du auf der Seite von ChatGPT eingibst.",
      alt: "Das Fenster von Codex mit den Knöpfen „Mit ChatGPT anmelden“, „API-Schlüssel verwenden“ und dem Eintrag „Weitere Optionen“. Eine Sprechblase sagt, dass für die Anmeldung der Gerätecode nötig ist.",
      setting:
        "Die Anmeldung per Gerätecode musst du in ChatGPT einmal erlauben, unter Einstellungen im Bereich Sicherheit: „Anmeldung per Gerätecode für Codex … aktivieren“. Teile einen Gerätecode mit niemandem.",
      settingAlt: "Die Einstellung „Anmeldung per Gerätecode für Codex, Excel, PowerPoint und Word aktivieren“ in ChatGPT, eingeschaltet.",
      rights:
        "Codex fragt, was es allein tun darf. Du arbeitest in einer abgetrennten Umgebung: Auch mit „Vollzugriff“ ist dein Rechner nicht betroffen. Dein Konto und alles, was du im Codespace eingibst, schon. Gib dort keine Passwörter ein.",
      rightsAlt: "Die Auswahl der Rechte von Codex: „Genehmigung anfordern“, „Für mich genehmigen“ und „Vollzugriff“.",
    },
    pause: {
      headline: "Pausieren und später weitermachen",
      lead:
        "Ein Codespace hält standardmäßig nach 30 Minuten ohne Eingabe von selbst an (Auto-Pause). GitHub löscht einen Codespace, den du 30 Tage nicht öffnest. Beides kannst du bei GitHub ändern.",
      items: [
        "Beim Anhalten bleiben deine Dateien erhalten, auch ungespeicherte Änderungen. Laufende Arbeit des Assistenten und die Vorschau stoppen.",
        "Zum Weitermachen öffnest du deine Codespaces auf GitHub (Knopf unten) und klickst bei deinem Codespace auf „Open“. Das dauert etwa eine Minute. Oder öffne im Repository „Code“ und dann „Codespaces“ und wähle den vorhandenen aus. Lege keinen neuen an: Der wäre leer.",
        "Nach 30 Tagen ohne Nutzung löscht GitHub alles. Bitte den Assistenten am Ende einer Sitzung, deine Arbeit auf GitHub zu sichern.",
        "Ein angehaltener Codespace kostet keine Rechenzeit, nur ein wenig Speicher. Wartezeit und Aufbewahrung stellst du bei GitHub unter „Settings“ und „Codespaces“ ein.",
      ],
      link: "Zu deinen Codespaces auf GitHub",
    },
    good: {
      headline: "Gut zu wissen",
      items: [
        "GitHub gibt kostenlosen Konten jeden Monat etwa 60 Stunden Codespace-Zeit. Beende den Codespace, wenn du fertig bist.",
        "Der Assistent darf in deinem Codespace alles tun und sieht das ganze Internet. Gib dort keine Passwörter und keine Daten von Schülerinnen und Schülern ein.",
        "Deine Texte gehen an den Anbieter des Assistenten (Anthropic oder OpenAI). Schreibe keine Namen von Lernenden hinein.",
        "Die fertige App sammelt keine Daten und läuft ohne Konto im Browser. Das prüft lernapps.net, bevor sie erscheint. Beim Üben sind Inhalt und App öffentlich, also ohne Namen und Schule.",
      ],
    },
  },

  // ── Eintragen (x-list-and-hear-back: s-listing-help, t-list-app, s-use-insight) ──────
  list: {
    title: "App eintragen · lernapps.net",
    description:
      "Deine Lern-App ist veröffentlicht? Trag sie in wenigen Minuten auf lernapps.net ein. Dann finden andere sie, und du erfährst, wenn sie geholfen hat.",
    headline: "Deine Lern-App ist veröffentlicht?\nTrag sie ein.",
    lead:
      "Das dauert ein paar Minuten. Danach finden Lehrkräfte und Eltern deine App. Und du erfährst, wenn sie geholfen hat.",
    noApp: "Noch keine App?",
    noAppLink: "So baust du eine mit deinem KI-Assistenten",
    criteria: {
      headline: "Was wir aufnehmen",
      items: [
        "Die App läuft im Browser, ohne Installation.",
        "Niemand braucht ein Konto.",
        "Sie ist kostenlos und ohne Werbung.",
        "Sie sammelt nichts heimlich: keine Analyse-Dienste, keine Werbe-Netzwerke. Fremde Server lädt sie höchstens nach einem Klick, zum Beispiel für ein Video.",
        "Lernende tun darin selbst etwas: ausprobieren, üben, entscheiden.",
        "Ihre Lizenz erlaubt eine Kopie (zum Beispiel MIT oder Apache 2.0 für den Code, CC BY 4.0 für Inhalte): lernapps.net liefert die App unter lernapps.net aus. Du bleibst die Urheberin oder der Urheber.",
      ],
    },
    fields: {
      headline: "Drei Angaben genügen",
      items: [
        { label: "Was lernt man damit?", hint: "Zwei, drei Sätze. Was tun die Lernenden?" },
        { label: "Für wen ist sie?", hint: "Fach und Klasse." },
        { label: "Wo ist sie zu finden?", hint: "Der Link zur App." },
      ],
      optional: "Wenn du magst: einzelne Themen mit eigenem Link. Dann landen Suchende direkt an der richtigen Stelle.",
    },
    // The ways, in this order: the assistant with the skill lernapps-listing (named in the prompt, site.tooling.listingRaw) is the way;
    // the issue form for those without such an assistant; the e-mail only as the fallback.
    flow: {
      headline: "So läuft das Eintragen ab",
      steps: [
        { who: "you", label: "Du & dein Assistent", title: "Ihr schlagt die App vor", body: "Dein Assistent öffnet einen Pull Request mit den drei Angaben." },
        { who: "auto", label: "automatisch", title: "Die Prüfung öffnet deine App", body: "An deiner Adresse, so wie Lernende sie öffnen. Fehlt etwas, steht es im Pull Request, und dein Assistent bessert nach." },
        { who: "team", label: "lernapps.net", title: "Wir sehen sie uns an", body: "Passt alles, nehmen wir die App auf." },
        { who: "auto", label: "automatisch", title: "Die Kopie entsteht", body: "Aus genau deinem Stand, noch einmal geprüft, auf lernapps.net." },
        { who: "team", label: "lernapps.net", title: "Andere finden sie", body: "Der Katalog verlinkt die Kopie und dein Repository als Quellcode." },
      ],
      after: "Neue Versionen übernimmt lernapps.net danach von selbst.",
      afterLink: "Warum es eine Kopie gibt",
    },
    own: {
      headline: "Deine App bleibt deine",
      intro:
        "Deine App bleibt an deiner eigenen Adresse, zum Beispiel auf GitHub Pages. Steht sie im Katalog, liefert lernapps.net zusätzlich eine Kopie aus, unter lernapps.net/apps/start/ und dem Namen deiner App. Diese Kopie öffnen Lernende.",
      items: [
        {
          title: "Wir nehmen dir nichts weg.",
          body: "Repository, Lizenz und deine Adresse bleiben bei dir. Du bleibst die Urheberin oder der Urheber, und der Katalog verlinkt dein Repository als Quellcode.",
        },
        {
          title: "Wir nehmen dir das Regulatorische ab.",
          body: "Schulen fragen, wer eine App betreibt und was mit den Daten geschieht. Für die Kopie antwortet lernapps.net: ein Anbieter, eine Datenschutzerklärung, ein Impressum. Und die Adresse bleibt, auch wenn deine App einmal umzieht.",
        },
        {
          title: "Die Kopie ist deine App.",
          body: "Wir bauen sie aus genau dem Stand, den du veröffentlicht hast, und prüfen sie, bevor Lernende sie sehen. Wir ändern nichts daran.",
        },
        {
          title: "Neue Versionen kommen von selbst.",
          body: "Veröffentlichst du eine neue Version, übernimmt lernapps.net sie in der Regel innerhalb einer Stunde. Updates der Werkzeuge gehen allein durch; geänderte Inhalte sehen wir uns vorher an.",
        },
      ],
    },
    ways: {
      headline: "So trägst du sie ein",
      agent: {
        title: "Mit deinem KI-Assistenten",
        body:
          "So geht es am schnellsten. Du brauchst einen KI-Assistenten, der auf deinem Rechner Befehle ausführen darf, und ein GitHub-Konto. Kopier diesen Auftrag und gib ihn ihm.",
        prompt: (skill, install) =>
          `Trag meine Lern-App auf lernapps.net ein. Nutz dazu den Skill lernapps-listing (${skill}, laden mit ${install}) und folge ihm. Prüf zuerst, ob die App die Bedingungen erfüllt. Hier ist der Link zu meiner App: `,
        label: "Auftrag für deinen Assistenten",
        copy: "Auftrag kopieren",
        copied: "Kopiert",
      },
      form: {
        title: "Ohne Assistenten: mit dem Formular",
        body: "Füll das Formular auf GitHub aus. Wir prüfen die App und tragen sie für dich ein. Dafür brauchst du ein GitHub-Konto.",
        button: "Zum Formular",
      },
      mail: {
        title: "Klappt nichts davon?",
        before: "Dann schick uns den Link zu deiner App",
        link: "per E-Mail",
        after: "Oliver hilft dir beim ersten Eintrag.",
        subject: "Meine App für lernapps.net",
      },
    },
    back: {
      headline: "Was du zurückbekommst",
      body:
        "Jedes Danke und jede Rückmeldung zu deiner App geben wir an dich weiter. Später zählen wir sie offen, als Summe, auf der Seite deiner App. Wer geklickt hat, wissen wir dann nicht. Und wir wollen es auch nicht wissen.",
    },
  },
  // ── Lernlandkarte: what there is to learn in a subject, and which app practises it (feat/learning-map, KD-02,
  // KD-06, KD-15). Our own terms, not the KMK's: Fach, Strang, Baustein, baut auf, Richtstufe, Lehrplan, Einordnung,
  // Quelle. ──────────────────────────────────────────────────────────────────────────────────────────────
  map: {
    name: "Lernlandkarte",
    // the start page, under the results
    home: {
      text: "Was gibt es in deinem Fach zu lernen, und welche App übt es schon?",
      link: "Zur Lernlandkarte",
    },
    // "Wo die App steht" on the app page (lernapps/apps#1297)
    app: {
      headline: "Wo die App steht",
      strand: "Strang",
      strands: "Stränge",
      strandCount: (n, total) => `${n} von ${total} Bausteinen dieses Strangs`,
      unitCount: (n) => `${n} Bausteine aus mehreren Strängen des Fachs`,
      curricula: "Im Lehrplan",
      curriculumNone: "Noch in keinem erfassten Lehrplan eingeordnet.",
      curriculum: (land, schoolType) => `${land}, ${schoolType}`,
      grades: (list) => `Klasse ${gradeList(list, "bis", "und")}`,
      units: (units) => `${units.length === 1 ? "Einheit" : "Einheiten"} ${units.join(", ")}`,
      before: "Baut auf",
      after: "Danach passt",
      beforeNone: "Keine andere App des Fachs, auf der sie aufbaut.",
      afterNone: "Noch keine App, die auf ihr aufbaut.",
      more: (n) => `und ${n} weitere`,
      practises: (n) => `Alle ${n} Bausteine ansehen`,
      competenciesHint: "Jeder Baustein führt zu seiner Seite auf der Lernlandkarte.",
      subjectMap: (subject) => `${subject} auf der Lernlandkarte`,
    },
    breadcrumb: "Brotkrumen",
    // how far teachers reviewed a subject's map (feat/map-status), on every page of the subject and on /map/
    status: {
      label: { draft: "Entwurf", checked: "Geprüft", reviewed: "Begutachtet" },
      draft:
        "Diese Karte ist nur eine Idee, um das Prinzip zu zeigen. Noch keine Lehrkraft des Fachs hat sie geprüft. Stränge, Bausteine und Pfeile können falsch sein oder fehlen.",
      checked: (n) =>
        `${n === 1 ? "Eine Lehrkraft" : `${n} Lehrkräfte`} des Fachs ${n === 1 ? "hat" : "haben"} diese Karte durchgesehen. Sie kann trotzdem Fehler enthalten.`,
      reviewed: (n) => `${n} Lehrkräfte des Fachs haben diese Karte durchgesehen.`,
      help: "Du unterrichtest das Fach? Sieh die Karte durch und sag uns, was fehlt oder falsch ist:",
      helpLink: "Mithelfen",
      helpNote: "(GitHub-Issue, braucht ein GitHub-Konto)",
      issueTitle: (subject) => `Lernlandkarte ${subject}: Durchsicht`,
      // /map/: what the labels of the cards mean
      levels: "Jede Karte sagt, wie weit sie geprüft ist:",
      levelsList: [
        "<b>Entwurf</b>: nur eine Idee, um das Prinzip zu zeigen. Noch keine Lehrkraft hat sie geprüft.",
        "<b>Geprüft</b>: Eine Lehrkraft des Fachs hat sie durchgesehen.",
        "<b>Begutachtet</b>: Mehrere Lehrkräfte des Fachs haben sie durchgesehen.",
      ],
    },
    grade: (label) => `Klasse ${label}`,
    covered: "eine App übt ihn",
    gap: "Lücke, noch keine App",
    close: "Schließen",
    otherStrand: (strand) => `Strang ${strand}`,

    // /map/: the terms, the model as a picture, the subjects
    terms: {
      title: "Lernlandkarte · lernapps.net",
      description:
        "Die Lernlandkarte zeigt für jedes Fach, was es zu lernen gibt, wie es aufeinander aufbaut und welche App es schon übt.",
      headline: "Lernlandkarten",
      lead: "Eine Lernlandkarte zeigt, was es in einem Fach zu lernen gibt und was worauf aufbaut. Und sie zeigt, welche App etwas schon übt – und wo noch eine fehlt.",
      // the maps there are, as cards
      subjects: "Diese Karten gibt es schon",
      subjectInfo: (strands, competencies) => `${strands} Stränge · ${competencies} Bausteine`,
      subjectCovered: (n) => `${n} davon übt schon eine App`,
      subjectCurricula: (n) => (n === 1 ? "1 Lehrplan erfasst" : `${n} Lehrpläne erfasst`),
      subjectOpen: "Karte öffnen",
      subjectsMore: "Weitere Fächer folgen.",
      // how the map and the apps belong together
      apps: {
        headline: "Karte und Apps",
        steps: [
          "Die Karte zerlegt ein Fach in <b>Bausteine</b>. Jeder hat einen kurzen Namen und einen Satz: „Ich kann …“.",
          "Jede App sagt, welche Bausteine ihre Seiten üben.",
          "Auf der Karte ist ein Baustein dann <b>blau</b>. Gestrichelt heißt: Hier fehlt noch eine App.",
        ],
        build: "Eine App für eine Lücke bauen",
      },
      // why the map is a method of our own
      method: {
        tag: "Ehrlich gesagt",
        headline: "Die Karte ist unsere eigene Methode",
        intro: "Es gibt keine fertige Vorlage, die zeigt, wie das Wissen eines Fachs zusammenhängt. Deshalb haben wir uns selbst eine Methode überlegt.",
        reasons: [
          "<b>Lehrpläne</b> legen fest, in welcher Reihenfolge unterrichtet wird. Jedes Bundesland hat eigene. Wie das Wissen logisch zusammenhängt, zeigen sie nur zum Teil.",
          "<b>Bildungsstandards der KMK</b> beschreiben, was Kinder können sollen. Die gibt es aber nicht für jedes Fach.",
        ],
        ours: "Wir ordnen das Wissen darum nach seinem logischen Zusammenhang: Was baut worauf auf? Jedes Land bekommt darin seine eigene Reihenfolge. Wählst du auf einer Karte einen Lehrplan, siehst du dessen Klassen.",
        feedback: "Etwas fehlt oder ist falsch eingeordnet?",
        feedbackLink: "Sag uns Bescheid",
        feedbackNote: "(GitHub-Issue, braucht ein GitHub-Konto)",
        issueTitle: "Lernlandkarte: ",
      },
      modelHeadline: "Wie die Karte aufgebaut ist",
      modelLead: "Klicke auf ein Kästchen im Bild. Dann bekommst du den Begriff erklärt.",
      pictureLabel: "Bild: wie die Teile der Karte zusammenhängen",
      // the nodes of the picture: the term (an id of `items`) and a short example
      nodes: {
        fach: "z. B. Mathematik",
        strang: "z. B. Stochastik",
        baustein: "„Ich kann …“",
        lehrplan: "z. B. Hessen, Gymnasium",
        quelle: "z. B. KMK-Standards",
        app: "auf lernapps.net",
        seite: "einer App",
      },
      edges: {
        hasMany: "hat mehrere",
        placement: "Einordnung",
        from: "stammt aus",
        staysIn: "bleibt in einem",
        practises: "übt",
        requires: "baut auf",
      },
      sentencesLead: "Lies jeden Pfeil als Satz:",
      sentences: [
        "Ein Fach hat mehrere Stränge.",
        "Ein Strang hat mehrere Bausteine.",
        "Ein Baustein baut auf anderen Bausteinen auf.",
        "Ein Lehrplan ordnet einen Baustein in Klassen ein (Einordnung).",
        "Ein Fach stammt aus einer Quelle.",
        "Eine App bleibt in einem Strang.",
        "Eine App hat mehrere Seiten.",
        "Eine Seite übt Bausteine.",
      ],
      definitions: "Alle Begriffe als Liste",
      kind: "Begriff",
      example: "Beispiel:",
      inPicture: "Im Bild:",
      items: [
        {
          id: "fach",
          title: "Fach",
          text: "Ein Schulfach. Für jedes Fach gibt es eine eigene Lernlandkarte.",
          example: "Mathematik, Physik, Musik.",
          links: "Ein Fach hat mehrere Stränge. Seine Stränge und Bausteine stammen aus einer Quelle.",
        },
        {
          id: "strang",
          title: "Strang",
          text: "Ein Teilgebiet des Fachs, das sich über mehrere Schuljahre zieht. Was darin vorkommt, baut aufeinander auf.",
          example: "Algebra, Geometrie, Stochastik.",
          links: "Ein Strang hat mehrere Bausteine. Eine App bleibt in einem Strang.",
        },
        {
          id: "baustein",
          title: "Baustein",
          text: "Eine Sache, die ein Kind lernen kann, mit einem kurzen Namen und einem Satz „Ich kann …“. Jeder Baustein gehört zu genau einem Strang.",
          example: "„Ich kann den Prozentwert berechnen.“",
          links: "Ein Baustein baut auf anderen Bausteinen auf. Ein Lehrplan ordnet ihn in Klassen ein. Seiten von Apps üben ihn.",
        },
        {
          id: "baut-auf",
          title: "baut auf",
          text: "Baustein B braucht Baustein A vorher. Das gilt auch über Stränge hinweg. So entsteht der Lernweg. Eine feste Reihenfolge innerhalb eines Strangs gibt es nicht.",
          example: "Exponentielles Wachstum (Strang Funktionen) baut auf der Prozentrechnung (Strang Arithmetik) auf.",
          links: "Der Pfeil führt von einem Baustein zu einem anderen.",
        },
        {
          id: "schritt",
          title: "Schritt",
          text: "Wo ein Baustein innerhalb seiner Richtstufe in der Kette „baut auf“ steht. Schritt 1 hat keine Voraussetzung aus derselben Richtstufe. Sonst steht ein Baustein einen Schritt unter seiner tiefsten Voraussetzung aus derselben Richtstufe. Alles im selben Schritt ist voneinander unabhängig; alles darüber kommt vorher.",
          example: "Prozentwert (Klasse 7/8) baut auf Brüchen (Klasse 5/6) und auf dem Dreisatz (Klasse 7/8, Schritt 1) auf. Also steht er in Klasse 7/8, Schritt 2.",
          links: "Der Schritt ist keine Angabe des Bausteins, er wird aus „baut auf“ und der Richtstufe berechnet. Im Bild hat er kein eigenes Kästchen.",
        },
        {
          id: "richtstufe",
          title: "Richtstufe",
          text: "Ungefähr, in welchen zwei Schuljahren ein Baustein dran ist: Klasse 5/6, 7/8 oder 9/10. Jeder Baustein hat eine. Die Karte zeigt sie, wenn kein Lehrplan gewählt ist oder ein Lehrplan den Baustein nicht einordnet.",
          example: "Baumdiagramm: Richtstufe 7/8.",
          links: "Die Richtstufe ist eine Angabe des Bausteins. Im Bild hat sie kein eigenes Kästchen.",
        },
        {
          id: "lehrplan",
          title: "Lehrplan und Einordnung",
          text: "Ein Lehrplan gilt für ein Bundesland und eine Schulform. Die Einordnung sagt, in welcher Klasse dieser Lehrplan einen Baustein vorsieht. Das können mehrere Klassen sein. Wir erfassen die Lehrpläne nach und nach.",
          example: "Baumdiagramm: Lehrplan Hessen, Gymnasium: Klasse 7 und 10.",
          links: "Ein Lehrplan ordnet Bausteine in Klassen ein.",
        },
        {
          id: "quelle",
          title: "Quelle",
          text: "Woher die Stränge und Bausteine eines Fachs stammen. Die Quelle sagt, wie verbindlich die Karte ist.",
          example: "KMK-Bildungsstandards Mathematik (2022). Für Fächer ohne Standards ein Fachverband oder der Lehrplan eines Landes.",
          links: "Ein Fach stammt aus einer Quelle.",
        },
        {
          id: "app",
          title: "App",
          text: "Eine Lern-App auf lernapps.net. Sie bleibt in einem Strang und wächst mit neuen Versionen entlang des Lernwegs.",
          example: "Eine App „Stochastik 5–10“.",
          links: "Eine App bleibt in einem Strang und hat mehrere Seiten.",
        },
        {
          id: "seite",
          title: "Seite",
          text: "Eine Seite einer App. Sie übt einen oder mehrere Bausteine. Daran sieht die Karte, welche Bausteine schon geübt werden und wo Lücken sind.",
          example: "Die Seite „Prozentwert“ einer App zur Prozentrechnung.",
          links: "Eine Seite gehört zu einer App und übt einen oder mehrere Bausteine.",
        },
      ],
      rulesHeadline: "Drei Regeln",
      rules: [
        "Jeder Baustein gehört zu genau einem Strang.",
        "Jede App bleibt in einem Strang und wächst mit neuen Versionen entlang der Pfeile „baut auf“.",
        "Wann ein Baustein dran ist, legt der Lehrplan fest. Ohne Lehrplan gilt die Richtstufe.",
      ],
      data: "Für KI-Assistenten gibt es jede Karte auch als Daten:",
    },

    // /map/<subject>/ and /map/<subject>/<curriculum>/
    subject: {
      title: (subject) => `Lernlandkarte ${subject} · lernapps.net`,
      titleCurriculum: (subject, curriculum) => `Lernlandkarte ${subject}, ${curriculum} · lernapps.net`,
      description: (subject) => `Was es in ${subject} zu lernen gibt, wann es dran ist und welche App es schon übt.`,
      headline: (subject) => `Lernlandkarte ${subject}`,
      howTo: {
        headline: "So liest du die Karte",
        all: "Alle Begriffe und wie sie zusammenhängen",
        method: "Warum diese Methode?",
        items: [
          { term: "Strang", id: "strang", where: "eine Spalte", text: "Ein Teilgebiet des Fachs, das sich über mehrere Schuljahre zieht." },
          { term: "Baustein", id: "baustein", where: "ein Kästchen", text: "Eine Sache, die ein Kind lernen kann: „Ich kann …“." },
          { term: "Richtstufe", id: "richtstufe", where: "eine Zeile", text: "Ungefähr wann ein Baustein dran ist. Wählst du einen Lehrplan, siehst du dessen Klassen." },
          { term: "App", id: "app", where: "die Farbe", text: "Blau heißt abgedeckt: Eine App übt den Baustein. Gestrichelt heißt Lücke: Noch keine App übt ihn." },
        ],
      },
      when: {
        label: "Wann ist was dran?",
        richtstufe: "Richtstufe (ohne Lehrplan)",
        curriculum: (land, schoolType) => `Lehrplan ${land}, ${schoolType}`,
        missing: (land) => `Lehrplan ${land} – noch nicht erfasst`,
        missingList: "Noch nicht erfasst:",
        current: "(gewählt)",
      },
      mode: {
        richtstufe:
          "Du siehst die Richtstufe: ungefähr, in welchen zwei Schuljahren ein Baustein dran ist. Jedes Land legt das etwas anders fest. Wählst du einen Lehrplan, ordnet die Karte die Bausteine nach dessen Klassen.",
        curriculum: (name, placed, total) =>
          `Du siehst den Lehrplan ${name}. Er ordnet ${placed} von ${total} Bausteinen einer Klasse zu. Ein Baustein steht in der ersten Klasse, in der er dran ist. „Wieder in Klasse …“ sagt, wann der Lehrplan ihn noch einmal aufgreift. Bausteine ohne Klasse stehen in der gestreiften Zeile ihrer Richtstufe.`,
      },
      // the legend; with JavaScript its entries are buttons that show only their kind
      legend: { covered: "Abgedeckt", gap: "Lücke" },
      filter: "Bausteine zeigen",
      corner: "Klasse ↓ · Strang →",
      // the two orders of the rows: by grade (this page) or by step of the chain (/map/<subject>/c/)
      order: { label: "Zeilen ordnen", grades: "Nach Klassen", steps: "Nach Klasse und Kette" },
      gridLabel: (subject) => `Lernlandkarte ${subject}: Bausteine nach Strang und Klasse`,
      noGrade: "noch ohne Klasse",
      count: (covered, total) => `${covered} von ${total} Bausteinen geübt`,
      again: (grades) => `wieder in Klasse ${grades}`,
      hint: "Klicke auf einen Baustein. Dann siehst du, worauf er aufbaut, wann er dran ist und welche App ihn übt.",
      source: "Stränge und Bausteine stammen aus:",
      json: "Die Karte als Daten (JSON)",
      // the details of a competency in the dialog
      details: {
        kind: (strand) => `Baustein · ${strand}`,
        richtstufe: "Richtstufe",
        unplaced: (band) => `noch nicht eingeordnet, es gilt die Richtstufe ${band}`,
        requires: "Baut auf",
        requiresNone: "auf keinem anderen Baustein",
        practised: "Geübt in",
        practisedNone: "noch keine App – Lücke",
        more: "Alle Angaben zum Baustein",
      },
    },

    // /map/<subject>/<strand>/
    strand: {
      title: (strand, subject) => `${strand} · Lernlandkarte ${subject} · lernapps.net`,
      description: (strand, subject) => `Der Strang ${strand} im Fach ${subject}: seine Bausteine nach Klasse und die Apps, die sie üben.`,
      whatIs: "Strang · was ist das?",
      lead: "Die Bausteine sind nach Richtstufe geordnet. Worauf ein Baustein aufbaut, steht auf seiner Seite.",
      gridLabel: (strand) => `Bausteine und Apps im Strang ${strand}, nach Richtstufe`,
      apps: "Apps in diesem Strang",
      gap: "Lücke · noch keine App",
      barCount: (n, total) => `${n} von ${total} Bausteinen`,
      build: {
        headline: "Eine App für diesen Strang bauen",
        body: "Eine App bleibt in einem Strang. Sie beginnt bei einem Baustein und wächst mit jeder neuen Version entlang des Lernwegs, zum Beispiel von Klasse 5 bis 10.",
        link: "Mit KI-Assistent bauen",
      },
    },

    // /map/<subject>/c/<competency>/
    // /map/<subject>/c/: the grid by steps of the chain (feat/map-steps)
    steps: {
      title: (subject) => `Lernlandkarte ${subject} nach Klasse und Kette · lernapps.net`,
      description: (subject) => `Was in ${subject} worauf aufbaut, Klasse für Klasse, Schritt für Schritt.`,
      headline: (subject) => `Lernlandkarte ${subject} nach Klasse und Kette`,
      lead: "Die Zeilen gehen nach Klassen: erst 5/6, dann 7/8, dann 9/10. In jeder Klasse steht ein Baustein einen Schritt unter seiner tiefsten Voraussetzung aus derselben Klasse. Alles, was ein Baustein braucht, steht also weiter oben. Alles im selben Schritt ist voneinander unabhängig.",
      corner: "Klasse und Schritt ↓ · Strang →",
      gridLabel: (subject) => `Lernlandkarte ${subject}: Bausteine nach Strang, Klasse und Schritt`,
      row: (step) => `Schritt ${step}`,
      place: (band, step) => `Klasse ${band} · Schritt ${step}`,
      hint: "Klicke auf einen Baustein. Dann siehst du, worauf er aufbaut und was auf ihm aufbaut, Schritt für Schritt.",
      // competencies outside the chain: no prerequisite, and nothing builds on them (feat/map-chains, KD-12)
      alone: {
        tag: "steht allein",
        placed: "Jeder Baustein ist in die Kette eingeordnet.",
        count: (n) => (n === 1 ? "1 Baustein steht allein:" : `${n} Bausteine stehen allein:`),
        why: "Sie haben keine Voraussetzung, und nichts baut auf ihnen auf.",
      },
      // the chain of the chosen competency, filled by assets/map-steps.js
      chain: {
        headline: "Die Kette",
        empty: "Wähle einen Baustein in der Karte. Dann siehst du hier seine Kette.",
        kind: (strand, place) => `${strand} · ${place}`,
        before: "Baut auf",
        after: "Darauf baut auf",
        nothing: "keine",
        page: "Zur Seite des Bausteins",
        clear: "Auswahl aufheben",
      },
      howTo: [
        { term: "Strang", id: "strang", where: "eine Spalte", text: "Ein Teilgebiet des Fachs, das sich über mehrere Schuljahre zieht." },
        { term: "Baustein", id: "baustein", where: "ein Kästchen", text: "Eine Sache, die ein Kind lernen kann: „Ich kann …“." },
        { term: "Schritt", id: "schritt", where: "eine Zeile", text: "Wo ein Baustein in seiner Klasse in der Kette „baut auf“ steht. Alles im selben Schritt ist voneinander unabhängig; alles darüber kommt vorher." },
        { term: "App", id: "app", where: "die Farbe", text: "Blau heißt abgedeckt: Eine App übt den Baustein. Gestrichelt heißt Lücke: Noch keine App übt ihn." },
      ],
    },

    competency: {
      quote: (text) => `„${text}“`,
      title: (name, subject) => `${name} · Lernlandkarte ${subject} · lernapps.net`,
      whatIs: "Baustein · was ist das?",
      strand: "Strang",
      source: "Quelle",
      richtstufe: "Richtstufe",
      path: {
        headline: "Die Kette",
        lead: "Was du vorher brauchst und was danach kommt, Schritt für Schritt.",
        requires: "Baut auf",
        direct: "direkt",
        self: "Dieser Baustein",
        place: (band, step) => `Klasse ${band} · Schritt ${step}`,
        requiredBy: "Darauf baut direkt auf",
        requiresNone: "Er baut auf keinem anderen Baustein auf.",
        requiredByNone: "Noch baut kein Baustein darauf auf.",
        further: (n, steps) => `Danach ${n === 1 ? "baut noch 1 Baustein" : `bauen noch ${n} Bausteine`} in ${steps === 1 ? "1 weiteren Schritt" : `${steps} weiteren Schritten`} darauf auf.`,
        furtherLink: "Die ganze Kette in der Karte nach Klasse und Kette",
      },
      when: {
        headline: "Wann ist er dran?",
        body: "Jeder Lehrplan legt selbst fest, in welcher Klasse ein Baustein dran ist. Ohne gewählten Lehrplan zeigt die Karte die Richtstufe.",
        head: { which: "Einordnung", grade: "Klasse", unit: "Im Lehrplan", state: "Stand" },
        richtstufe: "Richtstufe",
        standard: "gilt, wo kein Lehrplan gewählt oder erfasst ist",
        catalog: "gepflegt im Katalog",
        unit: (unit) => `Einheit ${unit}`,
        captured: "erfasst",
        unplaced: "noch nicht eingeordnet",
        others: "Andere Länder",
        missing: "noch nicht erfasst",
      },
      apps: {
        headline: "Welche App übt ihn?",
        none: "Noch übt keine App diesen Baustein. Das ist eine Lücke.",
        appLink: "Zur App",
        pages: "Seiten, die ihn üben:",
        build: "Du hast eine Idee, wie man das üben kann?",
        buildLink: "Baue eine App für diesen Strang",
      },
    },

    // /map/<subject>/grundwortschatz/: the basic vocabulary of a language (docs/learning-map-contract.md, section 6)
    vocabulary: {
      title: (subject) => `Grundwortschatz ${subject} · Lernlandkarte · lernapps.net`,
      description: (subject) => `Die Wörter, die im Fach ${subject} zuerst dran sind, nach Stufe A1 und A2, unabhängig vom Lehrbuch.`,
      headline: (subject) => `Grundwortschatz ${subject}`,
      lead: "Diese Wörter sind zuerst dran, unabhängig vom Lehrbuch. Die Stufe sagt, wie weit ein Wort ist: A1 zuerst, dann A2. Welche Wörter eine Seite braucht, folgt aus ihren Übungen.",
      principles: {
        headline: "So nutzt eine App die Liste",
        items: [
          "Sie baut auf dem Alltag von Kindern auf: Familie, Freunde, Schule, Essen, Wohnen, Freizeit.",
          "Sie wird nicht zu früh zu schwer: erst kurze Sätze im Präsens, eine neue Sache pro Übung.",
          "Sie setzt die Wörter der Stufen darunter voraus und führt jedes neue Wort auf der Seite mit seiner Bedeutung ein.",
          "Ein Wort über der Stufe oder außerhalb der Liste nimmt sie nur, wenn die Situation es braucht, und erklärt es dort.",
        ],
      },
      count: (n) => `${n} Wörter`,
      levelHeadline: (level, n) => `Stufe ${level} · ${n} Wörter`,
      head: { word: "Wort", pos: "Wortart", note: "Anmerkung" },
      corrected: "korrigiert",
      source: "Quelle:",
      licence: (licence) => `Lizenz der Liste: ${licence}. Die Wortliste ist aus der Quelle abgeleitet.`,
      cite: "Bitte so zitieren:",
      link: "Grundwortschatz",
      linkLead: "Welche Wörter zuerst dran sind:",
      pos: { NOM: "Nomen", VER: "Verb", ADJ: "Adjektiv", ADV: "Adverb", PRO: "Pronomen", PRP: "Präposition", KON: "Konjunktion", INT: "Ausruf", NUM: "Zahlwort", "DET:ART": "Artikel", "DET:POS": "Possessivbegleiter", "PRP:det": "Präposition mit Artikel" },
    },

    // The Länder, by their code (schemas/map.js, LANDS).
    lands: {
      BW: "Baden-Württemberg",
      BY: "Bayern",
      BE: "Berlin",
      BB: "Brandenburg",
      HB: "Bremen",
      HH: "Hamburg",
      HE: "Hessen",
      MV: "Mecklenburg-Vorpommern",
      NI: "Niedersachsen",
      NW: "Nordrhein-Westfalen",
      RP: "Rheinland-Pfalz",
      SL: "Saarland",
      SN: "Sachsen",
      ST: "Sachsen-Anhalt",
      SH: "Schleswig-Holstein",
      TH: "Thüringen",
    },
  },
};

// The prepared e-mails of the app page, one per button: { label, subject, body }.
export function addMails(texts) {
  const T = texts.app.thanks;
  const M = texts.app.mail;
  texts.app.mails = {
    thanks: (app, creator, page) => [
      { label: `♥ ${T.thank}`, subject: M.thanksSubject(app), body: M.thanksBody(app, creator, page) },
    ],
    used: (app, page) =>
      T.used.map((u) => ({ label: u.label, subject: M.usedSubject(app, u.label), body: M.feedbackBody(M.usedSubject(app, u.label), page) })),
    feedback: (app, page) =>
      T.feedback.map((f) => ({ label: f.label, subject: M.feedbackSubject(app, f.label), body: M.feedbackBody(M.feedbackSubject(app, f.label), page) })),
  };
}
addMails(de);

export default de;
