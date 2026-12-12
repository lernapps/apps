// All texts of lernapps.net/apps/ (English): the translation of de.js, same structure. Plain English, short
// sentences, active voice, no jargon, friendly "you". Templates contain no copy of their own.
import { addMails } from "./de.js";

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

const en = {
  meta: {
    siteName: "lernapps.net",
  },

  // Words for the data of an entry.
  grades: {
    one: (g) => `Grade ${g}`,
    two: (a, b) => `Grades ${a} and ${b}`,
    range: (a, b) => `Grades ${a} to ${b}`,
  },

  // ── Find ─────────────────────────────────────────────────────────────────────────────
  find: {
    title: "Find learning apps · lernapps.net",
    description:
      "Find a learning app for your next lesson or for tonight: free, no sign-up, ready right away.",
    headline: "A learning app for your next lesson",
    lead: "Free, no sign-up, ready right away. Search for a topic or choose a subject.",
    parents: "A test tomorrow? Your child can start tonight at the kitchen table.",
    form: {
      label: "Search",
      query: "Topic",
      queryPlaceholder: "e.g. percent or tree diagram",
    },
    count: { none: "No app found", one: "1 app", many: (n) => `${n} apps` },
    matched: "Matching pages:",
    subjects: {
      headline: "Or choose a subject",
      apps: (n) => (n === 1 ? "1 app" : `${n} apps`),
      buildTile: { title: "Build for other subjects", body: "Your subject is missing? Build the first app." },
      all: (n) => `All ${n} apps`,
    },
    results: {
      count: (n, subjects) => `${n === 1 ? "1 app" : `${n} apps`} in ${subjects === 1 ? "1 subject" : `${subjects} subjects`}`,
      hits: (n) => (n === 1 ? "1 match" : `${n} matches`),
      toSubject: (subject) => `All apps in ${subject}`,
      more: (n, subject) => `${n} more ${n === 1 ? "match" : "matches"} in ${subject}`,
      matchedBlocks: "Matching building blocks:",
      and: (n) => `and ${n} more`,
    },
    searched: { topic: "on “{v}”", subject: "in {v}", grade: "for grade {v}" },
    empty: {
      headline: "There is no app for this yet. Not yet.",
      headlineSearched: "There is no app {suche} yet. Not yet.",
      body: [
        "There is no company and no editorial team behind lernapps.net. Every app here was built by a person who cares about good digital education. That is why a lot is still missing, and some grades hardly appear.",
        "The good news: your AI assistant already knows the subject matter. You know what learners in this grade need. Together you build the app, and then everyone finds it here. You don't have to program.",
      ],
      build: "Build an app yourself",
      maps: "The learning map shows what a subject holds and where an app is still missing.",
      mapsLink: "To the learning map",
    },
    practice: "Only want to practise for a test with your own material?",
    practiceLink: "Then have a look at Practise",
    hint: { text: "Nothing that fits?", link: "Build one yourself" },
    build: {
      headline: "Nothing that fits?",
      body: "No editorial team writes here; people like you build the apps. What is missing, you can build yourself. Then everyone else who looks for it finds it too.",
      link: "Build an app yourself",
    },
    trust: {
      headline: "Which apps are listed here",
      body:
        "Only apps that run in the browser, without sign-up and without installation. They are free, have no ads and collect nothing in secret. So you can use them without a long check.",
      link: "What exactly we require",
      whoHeadline: "Who is behind lernapps.net",
      who: "Not a company, but people who care about digital education. Teachers, parents and others build the apps and offer them here to everyone. We earn nothing from you or your data. That is why there are no ads and no accounts here.",
    },
    cardLink: (title) => `More about ${title}`,
    start: "Start",
    details: "Details, fitness & QR code",
    // The series of an app (entry field series): "Millbrook 2/6", spoken "Series Millbrook, app 2 of 6".
    seriesMark: (index, of) => `${index}/${of}`,
    seriesSpoken: (title, index, of) => `Series ${title}, app ${index} of ${of}`,
    // Where an app stands in its subject (lernapps/apps#1297): the locator (strands × grade bands) and the line below the
    // summary. A cell is light for 1 to 3 building blocks of the app, strong for 4 or more.
    place: {
      alt: (parts) => `Place in the subject: ${parts.join("; ")}`,
      altStrand: (strand, bands) => `${strand}, ${bands.join(", ")}`,
      altBand: (band, n) => `${band}: ${n === 1 ? "1 building block" : `${n} building blocks`}`,
      count: (n, total) => `${n} of ${total} building blocks in the strand`,
      unit: (n, strands) => `${n} building ${n === 1 ? "block" : "blocks"} in ${strands} strands:`,
      more: (n) => `and ${n} more`,
      and: "and",
      legend: "As on the learning map: strands from left to right, grades from top to bottom. Light: 1 to 3 building blocks of the app, dark: 4 or more.",
      linkLabel: (alt) => `${alt}. To the learning map`,
    },
    // The link to the learning map above the results when a subject is chosen.
    mapLink: (subject) => `See ${subject} on the learning map`,
  },

  // ── Subject page (lernapps/apps#1298): /en/subject/<id>/ ───────────────────────────
  subject: {
    title: (subject) => `${subject}: learning apps · lernapps.net`,
    description: (subject) => `Learning apps for ${subject}, ordered by the strands of the learning map: free, no sign-up, ready right away.`,
    back: "All subjects",
    lead: (subject) => `What you learn in ${subject} and which app helps.`,
    searchLabel: (subject) => `Search in ${subject}`,
    searchPlaceholder: "e.g. equation",
    view: { label: "View", apps: "Apps", map: "Learning map" },
    bands: { label: "Grade", all: "All grades" },
    series: {
      headline: (subject) => `Series in ${subject}`,
      apps: (n) => `${n} apps`,
      only: "Only this series",
      all: "Show all apps",
    },
    count: { none: "No app found", many: (n, total) => `${n} of ${total} apps` },
    groups: {
      units: "Units across several strands",
      unitsStrands: "Strands:",
      none: "Without a place on the learning map",
      apps: (n) => (n === 1 ? "1 app" : `${n} apps`),
      strandMap: (strand) => `${strand} on the learning map`,
    },
    inBand: {
      one: "1 building block in {band}:",
      many: "{n} building blocks in {band}:",
      blocks: (n) => (n === 1 ? "1 building block:" : `${n} building blocks:`),
    },
    map: {
      gaps: (n) => (n === 1 ? "1 building block of the subject has no app yet." : `${n} building blocks of the subject have no app yet.`),
      gapsLink: "See the gaps on the learning map",
      draft: (subject) => `The learning map for ${subject} is a draft. Do you teach the subject? Look through it and tell us what is missing or wrong.`,
      draftLink: "To the learning map",
      all: (n, subject) => `All ${n} building blocks of ${subject} on the learning map: what belongs to the subject, what builds on what and where an app is still missing. For teachers and everyone who builds apps.`,
      allLink: "To the learning map",
    },
  },

  // ── App page ─────────────────────────────────────────────────────────────────────────
  app: {
    title: (name) => `${name} · lernapps.net`,
    by: "Built by",
    open: "Start",
    openHint: "Opens in a new tab. This page stays open.",

    topics: {
      headline: "Straight to a topic",
      body: "Each link leads to exactly this topic in the app.",
    },

    fitness: {
      headline: "May you use it?",
      lead: "The most important points at a glance:",
      account: "No sign-up: nobody needs an account.",
      install: "No installation: the app runs in the browser, on any device.",
      free: "Free and without ads.",
      storage: {
        none: "The app stores nothing.",
        device: "What people enter stays on the device. At most, the app remembers progress in the browser.",
      },
      thirdParty: {
        none: "No connection to third-party servers.",
        "on-click": (note) => `Third-party servers only after a click. ${note}`,
      },
      unchecked: "The app was checked: when it was listed, an automatic check compared these statements with the app.",
      checked: "lernapps.net checked these statements automatically.",
    },

    bring: {
      headline: "How the app gets to your class",
      linkLabel: "Link for your class",
      copy: "Copy link",
      copied: "Copied",
      qrLabel: "To scan with tablets or phones",
      qrAlt: (name) => `QR code for ${name}`,
      tips: [
        "On the projector: open the app and switch to full screen.",
        "On the class's devices: share the link or show the QR code.",
        "At home: send your child the link. No account needed.",
      ],
    },

    thanks: {
      headline: "Did the app help?",
      body: (creator) =>
        `lernapps.net is free. Your thanks go to ${creator}. They show that the app helps. And they keep lernapps.net alive.`,
      how: "One click opens your email program with a ready message. You only have to send it.",
      thank: "Say thanks",
      usedHeadline: "Where did you use it?",
      used: [
        { key: "unterricht", label: "In class" },
        { key: "zuhause", label: "At home" },
      ],
      feedbackHeadline: "How did it go?",
      issue: (creator) => `Do you have a GitHub account? Then write to ${creator} directly:`,
      issueLink: "Open an issue",
      issueTitle: (app) => `Feedback on “${app}”`,
      issueBody: (page) => `App: ${page}\n\nWhat did you notice?\n`,
      feedback: [
        { key: "gut", label: "It fit well" },
        { key: "zu-schwer", label: "Was too hard" },
        { key: "zu-leicht", label: "Was too easy" },
        { key: "technik", label: "Had technical problems" },
        { key: "fehler", label: "Mistake in the content" },
      ],
      opened: "Thank you! Send the email and it arrives.",
      noMail: { before: "No email program? Just write to", thanks: "(thanks)", or: "or", feedback: "(feedback)." },
      privacy:
        "Until we count clicks, your thanks reach us as an email. We see your email address then. We use it only for this. The addresses are on beimir.net, the founder's domain.",
      privacyLink: "More about this",
      privacyHref: "/privacy/#en-thanks",
      reminder: "Back from the app? Say thanks if it helped.",
      reminderLink: "Go to thanks",
    },

    // The prepared e-mails. The note says why it is an e-mail for now.
    mail: {
      thanksSubject: (app) => `Thanks for “${app}”`,
      thanksBody: (app, creator, page) =>
        `Thanks for “${app}”!\n\n(You can add something here. You don't have to.)\n\n` +
        `App: ${page}\n\n` +
        `– Note from lernapps.net –\nLater you will say thanks with one click, without any email. We will only count it as a sum. ` +
        `This email just helps us test whether thanks arrive. We pass your thanks on to ${creator}.`,
      usedSubject: (app, where) => `Used: ${where} – “${app}”`,
      feedbackSubject: (app, label) => `Feedback on “${app}”: ${label}`,
      feedbackBody: (line, page) =>
        `${line}\n\n(If you like: what exactly? You don't have to write anything.)\n\n` +
        `App: ${page}\n\n` +
        `– Note from lernapps.net –\nLater you will give feedback with one click, without any email. ` +
        `This email just helps us test whether feedback arrives.`,
      wave: "Referral:", // + the referral code, added by assets/app.js
    },

    creator: {
      headline: "Who built the app",
      source: "View source code",
      own: "Did you publish a learning app yourself?",
      ownLink: "List it",
    },
    back: "All apps",
  },

  // ── Build ────────────────────────────────────────────────────────────────────────────
  // A series of apps (lernapps/apps#1299): its page /series/<id>/ and the line on an app's page.
  series: {
    title: (name) => `Series ${name}`,
    description: (name, count) => `The ${count} apps of the series ${name}, in the order in which they build on each other.`,
    back: "All apps",
    appLine: (index, of) => `App ${index} of ${of}`,
    linkLabel: (title) => `Series ${title}`,
    listHeadline: "The apps of the series",
    intro: "The apps build on each other. You can do apps of the same grade in a different order.",
    // The fixed text for teachers and parents: how the order comes about (always shown, with or without a concept).
    orderExplain:
      "The order comes from the learning map: an app comes before another when more building blocks of the other build on it than the other way round. Some apps do not depend on each other. Then the number is only a suggestion.",
    orderFixed: "The series sets the order itself; it does not come from the learning map.",
    filterLabel: "Filter by grade",
    allGrades: "All grades",
    shown: (shown, all) => `${shown} of ${all} apps`,
    start: "Start",
    details: "Details",
    from: "You come from here",
    fromHint: "You have just finished the marked app.",
    conceptSummary: "For teachers and parents: the concept of the series and its order",
    orderSummary: "For teachers and parents: how the order comes about",
    appLabel: (title) => `More about ${title}`,
  },
  build: {
    title: "Build an app · lernapps.net",
    description:
      "Build a learning app with your AI assistant, even without programming skills. It plans with you, builds the app and checks it.",
    headline: "Build a learning app\nwith your AI assistant.",
    lead:
      "You don't have to program. You say what the app should teach. Your assistant plans with you, builds the app and checks it.",
    searched: "Looking for something {suche}? Then build it, for you and everyone who looks for it.",
    give: {
      headline: "Who brings what",
      items: [
        { who: "you", title: "You bring", body: "What your learners need: which content is coming up, where they struggle, which examples they know." },
        { who: "ki", title: "The AI brings", body: "The subject knowledge and the programming. It plans with you, builds the app and checks it." },
        { who: "la", title: "lernapps.net brings", body: "Templates, rules and checks, so that the app turns out well. And the way to share it with others." },
      ],
    },
    steps: {
      headline: "How it works",
      items: [
        { who: "you", label: "You", title: "Find a gap", body: "The learning map shows which building blocks no app practises yet. Pick one.", link: "See the learning map" },
        { who: "you", label: "You", title: "Give the task", body: "Copy the task from above and give it to your assistant." },
        { who: "team", label: "You and the AI", title: "Confirm the plan", body: "The assistant asks what the app should teach and writes the plan with you. It builds only after your yes." },
        { who: "you", label: "You", title: "List it", body: "You publish the app for free through GitHub. Your assistant tells you where to click.", link: "How to publish your app" },
      ],
    },
    more: {
      headline: "Other ways and more help",
      lead: "The way above is enough for most people. Here is what you need if your case is different.",
    },
    haveApp: "Already have an app?",
    haveAppLink: "Go straight to listing it",
    start: {
      headline: "Tell your assistant:",
      body: "You need an AI assistant that may run commands on your computer. Copy this task and give it to the assistant.",
      label: "Task for your assistant",
      prompt: (llms, command, search = "") =>
        `Build a learning app for lernapps.net with me${search}. First read ${llms} and follow the quick path: start the app in a new, empty folder with ${command} (for <name> a short name without spaces). Then ask me what the app should teach, and write the plan with me. Only when I have confirmed the plan, create the app as the plan says.`,
      copy: "Copy task",
      copied: "Copied",
      practice: "Want to practise for a test with your own material?",
      practiceLink: "Then have a look at Practise",
    },
    codespaces: {
      headline: "Build without installing anything",
      body: "No assistant on your computer? Then build in the browser: in a GitHub codespace, with Claude or ChatGPT in it. You install nothing.",
      link: "Build with Codespaces",
    },
    which: {
      headline: "Which assistant?",
      body: "Any assistant works if it can use skills and change files. We build with Claude Code ourselves. Even a very cheap model already builds good apps. But what counts most is what you know about your subject and your learners.",
      link: "Which assistants we use",
    },
    tools: {
      headline: "What lernapps.net provides for you to build",
      body: "Guides, templates for the apps and checks that help you build, easier and faster, an app that others can use well too. Your assistant uses them by itself. You can also read them yourself.",
      link: "Go to the build tools",
      github: "Your app is published through GitHub: free, public and at your own address. You do not need to know GitHub. The tools do most of it, and your assistant tells you when you need to click something.",
      githubLink: "What GitHub is and what we use it for",
    },
    free: {
      headline: "Rather build freely?",
      body: "You can also build your app without our templates: by hand, with another framework or with tools such as Lovable or bolt.new. Then add",
      rulesLink: "the rules of lernapps.net",
      rules: "to the tool, for example as knowledge for the project. They hold for every app, whatever it is built with. What counts are",
      criteriaLink: "the conditions",
      check: "When you list the app, we check the published app just like any other.",
    },
    next: {
      headline: "And then: out into the world",
      body: "Your app can be really good software for you. But if you want the world to hear about it, you have to publish it!",
      enterLink: "How to publish your app",
    },
  },

  // ── Build with Codespaces (subpage of /build/) ──────
  codespaces: {
    title: "Build and practise with Codespaces · lernapps.net",
    description:
      "Build a learning app or practise for an occasion in the browser without installing anything: with GitHub Codespaces and your AI assistant, Claude or ChatGPT.",
    headline: "Build and practise with Codespaces",
    lead:
      "You do not have to install anything on your computer. A codespace is a ready-made workplace in the browser. Your AI assistant is already in it.",
    openCodespaces: "To your codespaces",
    template: "To the template on GitHub",
    otherWay: "Rather build with an assistant on your own computer?",
    needs: {
      lead: "You need:",
      headline: "What you need",
      items: [
        "A free GitHub account.",
        "A subscription or a key for an AI assistant: Claude (Claude Pro or higher) or ChatGPT (with Codex).",
        "You pay for the AI yourself. lernapps.net does not pay for AI use.",
      ],
    },
    overview: {
      headline: "What your workplace looks like",
      body: "Once the codespace is open you see a window like this. The red speech bubbles explain the main parts.",
      alt:
        "The codespace in the browser: the files of the app on the left, the guide in the middle, the sign-in of Claude Code on the right, the terminal at the bottom. The icons for Claude and Codex are at the top right of the editor.",
      parts: [
        { title: "Left:", body: "The files of your app. They are created bit by bit." },
        { title: "Top right of the editor:", body: "Here you start your assistant: Claude or Codex (ChatGPT)." },
        { title: "Right:", body: "The sign-in opens here. Sometimes it causes problems. How to solve them is further down." },
        { title: "Middle:", body: "The guide (README). Read it, at least the first time." },
        { title: "Bottom:", body: "The terminal. You probably do not need it and can minimise it." },
      ],
    },
    screenshotsGerman: "The screenshots are in German, like your codespace if your browser is set to German. Click a picture to see it larger.",
    steps: {
      headline: "How it works",
      intro:
        "You can do two things here: build an app and share it, or practise for an occasion, such as a test. The steps are the same, except in three places. They are marked “Build” and “Practise”.",
      buildLabel: "Build:",
      practiceLabel: "Practise:",
      template:
        "Open the template on GitHub (github.com/lernapps/start). Click “Use this template”, then “Create a new repository”. Give it a short name, for example “fractions”. The repository belongs to you.",
      templateBuild: "This repository becomes the repository of your app and stays.",
      templatePractice: "This repository is only your workplace. It can go afterwards.",
      start:
        "Open your new repository. Click “Code”, then “Codespaces” and “Create codespace on main”. GitHub starts the workplace. This takes about two minutes.",
      trust:
        "The editor asks whether you trust the authors of the files in this folder. Click “Trust folder and continue”. Without this yes the extensions for Claude and Codex stay off.",
      trustAlt: "The question “Do you trust the authors of the files in this folder?” with an arrow to the button “Trust folder and continue”.",
      signIn: "Sign in to your assistant. How is described below for Claude and for ChatGPT.",
      describe:
        "Tell the assistant what you want. It puts everything in this folder, not in a subfolder. You confirm its plan and the interim results.",
      describeBuild: "Which app you want to build. It asks for the topic, the grade and what learners do.",
      describePractice: "What you want to practise for, for example “for the maths test next week”. Give it photos of the worksheets, with the subject, the grade and what is covered.",
      publish: "At the end the assistant checks the app.",
      publishBuild: "It helps you publish it.",
      publishBuildLink: "How to publish your app",
      publishPractice: "It gives you the ZIP file with the folder “src”. Submit it in the form and get the link to the app.",
      publishPracticeLink: "Submitting step by step",
    },
    claude: {
      headline: "Signing in to Claude",
      body: "Click the icon of Claude at the top right of the editor. A window opens on the right. Choose “Claude.ai Subscription”, then “Continue in browser”.",
      alt: "The window of Claude Code with the message “Continue in browser”, a field with the address for signing in and a button to copy the address. A speech bubble says that signing in probably fails the first time.",
      error:
        "The first time, signing in probably fails. The browser then says that the page “localhost” cannot be reached. That is normal in a codespace.",
      errorAlt: "A browser page with the message “This site can’t be reached. localhost refused to connect”.",
      open:
        "Copy the address from the window of Claude (button next to the field) and paste it again into a new tab of your browser. Then signing in continues. If the page shows a code, copy it and paste it into the window of Claude. The editor sometimes asks whether it may open the web page: click “Open”.",
      openAlt: "The question “Do you want Code to open the external website?” with an arrow to the button “Open”.",
    },
    chatgpt: {
      headline: "Signing in to ChatGPT (Codex)",
      body: "Click the icon of Codex at the top right of the editor. Do not choose “Sign in with ChatGPT” but “More options” and then signing in with a device code (“device flow”). It shows you a code that you enter on the page of ChatGPT.",
      alt: "The window of Codex with the buttons “Sign in with ChatGPT”, “Use API key” and the entry “More options”. A speech bubble says that signing in needs the device code.",
      setting:
        "You have to allow the device code in ChatGPT once, in the settings under security: “Enable device code login for Codex …”. Never share a device code with anyone.",
      settingAlt: "The setting “Enable device code login for Codex, Excel, PowerPoint and Word” in ChatGPT, switched on.",
      rights:
        "Codex asks what it may do on its own. You work in a separate environment: even with “Full access” your computer is not affected. Your account and everything you type in the codespace are. Do not type passwords there.",
      rightsAlt: "The choice of Codex’s rights: “Request approval”, “Approve for me” and “Full access”.",
    },
    pause: {
      headline: "Pausing and continuing later",
      lead:
        "By default a codespace stops by itself after 30 minutes without input (auto-pause). A codespace you do not open for 30 days is deleted. You can change both at GitHub.",
      items: [
        "When it stops, your files stay, even changes that are not saved yet. Running work of the assistant and the preview end.",
        "To continue, open your codespaces on GitHub (button below) and click “Open” at your codespace. That takes about a minute. Or open “Code” in the repository, then “Codespaces”, and choose the existing one. Do not create a new one: it would be empty.",
        "Because everything is deleted after 30 days without use: ask the assistant at the end of a session to save your work on GitHub.",
        "A stopped codespace costs no computing time, only a little storage. You set the waiting time and the retention at GitHub under “Settings” and “Codespaces”.",
      ],
      link: "To your codespaces on GitHub",
    },
    good: {
      headline: "Good to know",
      items: [
        "GitHub gives free accounts about 60 hours of codespace time each month. Stop the codespace when you are done.",
        "The assistant may do anything in your codespace and sees the whole internet. Do not type passwords or data of pupils there.",
        "Your texts go to the provider of the assistant (Anthropic or OpenAI). Do not write names of learners in them.",
        "The finished app collects no data and runs in the browser without an account. lernapps.net checks that before it appears. When you practise, content and app are public, so without names and school.",
      ],
    },
  },

  // ── List ─────────────────────────────────────────────────────────────────────────────
  list: {
    title: "List an app · lernapps.net",
    description:
      "Is your learning app published? List it on lernapps.net in a few minutes. Then others find it, and you hear when it helped.",
    headline: "Is your learning app published?\nList it.",
    lead:
      "It takes a few minutes. After that, teachers and parents can find your app. And you hear when it helped.",
    noApp: "No app yet?",
    noAppLink: "How to build one with your AI assistant",
    criteria: {
      headline: "What we accept",
      items: [
        "The app runs in the browser, without installation.",
        "Nobody needs an account.",
        "It is free and has no ads.",
        "It collects nothing in secret: no analytics services, no ad networks. At most it loads third-party servers after a click, for example for a video.",
        "Learners do something themselves: try out, practise, decide.",
        "Its licence allows a copy (for example MIT or Apache 2.0 for the code, CC BY 4.0 for content): lernapps.net serves the app at lernapps.net. You stay its author.",
      ],
    },
    fields: {
      headline: "Three details are enough",
      items: [
        { label: "What do people learn with it?", hint: "Two or three sentences. What do the learners do?" },
        { label: "Who is it for?", hint: "Subject and grade." },
        { label: "Where can it be found?", hint: "The link to the app." },
      ],
      optional: "If you like: single topics with their own link. Then people searching land right at the right place.",
    },
    flow: {
      headline: "How listing works",
      steps: [
        { who: "you", label: "You & assistant", title: "You propose the app", body: "Your assistant opens a pull request with the three details." },
        { who: "auto", label: "automatic", title: "The check opens your app", body: "At your address, the way learners open it. If something is missing, it says so in the pull request, and your assistant fixes it." },
        { who: "team", label: "lernapps.net", title: "We take a look", body: "If everything fits, we add the app." },
        { who: "auto", label: "automatic", title: "The copy is made", body: "From exactly your version, checked once more, on lernapps.net." },
        { who: "team", label: "lernapps.net", title: "Others find it", body: "The catalog links the copy and your repository as the source code." },
      ],
      after: "After that, lernapps.net takes over new versions by itself.",
      afterLink: "Why there is a copy",
    },
    own: {
      headline: "Your app stays yours",
      intro:
        "Your app stays at your own address, for example on GitHub Pages. Once it is in the catalog, lernapps.net also serves a copy, at lernapps.net/apps/start/ and your app's name. Learners open that copy.",
      items: [
        {
          title: "We take nothing away from you.",
          body: "The repository, the licence and your address stay with you. You stay the author, and the catalog links your repository as the source code.",
        },
        {
          title: "We take the regulatory part off your hands.",
          body: "Schools ask who runs an app and what happens to the data. For the copy, lernapps.net answers: one provider, one privacy notice, one imprint. And the address stays, even if your app moves one day.",
        },
        {
          title: "The copy is your app.",
          body: "We build it from exactly the version you published and check it before learners see it. We change nothing in it.",
        },
        {
          title: "New versions arrive by themselves.",
          body: "When you publish a new version, lernapps.net usually takes it over within an hour. Updates of the tools go through by themselves; we look at changed content first.",
        },
      ],
    },
    ways: {
      headline: "How to list it",
      agent: {
        title: "With your AI assistant",
        body:
          "This is the fastest way. You need an AI assistant that may run commands on your computer, and a GitHub account. Copy this task and give it to the assistant.",
        prompt: (skill, install) =>
          `List my learning app on lernapps.net. Use the skill lernapps-listing (${skill}, install with ${install}) and follow it. First check whether the app meets the conditions. Here is the link to my app: `,
        label: "Task for your assistant",
        copy: "Copy task",
        copied: "Copied",
      },
      form: {
        title: "Without an assistant: with the form",
        body: "Fill in the form on GitHub. We check the app and list it for you. You need a GitHub account for this.",
        button: "Go to the form",
      },
      mail: {
        title: "None of this works?",
        before: "Then send us the link to your app",
        link: "by email",
        after: "Oliver helps you with your first listing.",
        subject: "My app for lernapps.net",
      },
    },
    back: {
      headline: "What you get back",
      body:
        "We pass on every thanks and every piece of feedback on your app. Later we count them openly, as a sum, on your app's page. We won't know who clicked. And we don't want to know.",
    },
  },
  // ── Learning map ──────────────────────────────────────────────────────────────────────────────────────
  map: {
    name: "Learning map",
    home: {
      text: "What is there to learn in your subject, and which app already practises it?",
      link: "To the learning map",
    },
    // "Where the app stands" on the app page (lernapps/apps#1297)
    app: {
      headline: "Where the app stands",
      strand: "Strand",
      strands: "Strands",
      strandCount: (n, total) => `${n} of the ${total} building blocks of this strand`,
      unitCount: (n) => `${n} building blocks from several strands of the subject`,
      curricula: "In the curriculum",
      curriculumNone: "Not yet placed in a captured curriculum.",
      curriculum: (land, schoolType) => `${land}, ${schoolType}`,
      grades: (list) => `${list.length === 1 ? "Grade" : "Grades"} ${gradeList(list, "to", "and")}`,
      units: (units) => `${units.length === 1 ? "Unit" : "Units"} ${units.join(", ")}`,
      before: "Builds on",
      after: "Fits next",
      beforeNone: "No other app of the subject that it builds on.",
      afterNone: "No app yet that builds on it.",
      more: (n) => `and ${n} more`,
      practises: (n) => `Show all ${n} building blocks`,
      competenciesHint: "Each building block leads to its page on the learning map.",
      subjectMap: (subject) => `${subject} on the learning map`,
    },
    status: {
      label: { draft: "Draft", checked: "Checked", reviewed: "Reviewed" },
      draft:
        "This map is only an idea to show the principle. No teacher of the subject has checked it yet. Strands, building blocks and arrows may be wrong or missing.",
      checked: (n) =>
        `${n === 1 ? "One teacher" : `${n} teachers`} of the subject ${n === 1 ? "has" : "have"} looked through this map. It may still contain mistakes.`,
      reviewed: (n) => `${n} teachers of the subject have looked through this map.`,
      help: "Do you teach the subject? Look through the map and tell us what is missing or wrong:",
      helpLink: "Help out",
      helpNote: "(GitHub issue, needs a GitHub account)",
      issueTitle: (subject) => `Learning map ${subject}: review`,
      levels: "Each map says how far it has been checked:",
      levelsList: [
        "<b>Draft</b>: only an idea to show the principle. No teacher has checked it yet.",
        "<b>Checked</b>: one teacher of the subject has looked through it.",
        "<b>Reviewed</b>: several teachers of the subject have looked through it.",
      ],
    },
    breadcrumb: "Breadcrumb",
    grade: (label) => `Grade ${label}`,
    covered: "an app practises it",
    gap: "gap, no app yet",
    close: "Close",
    otherStrand: (strand) => `strand ${strand}`,

    terms: {
      title: "Learning map · lernapps.net",
      description:
        "For each subject, the learning map shows what there is to learn, how it builds on itself and which app already practises it.",
      headline: "Learning maps",
      lead: "A learning map shows what there is to learn in a subject and what builds on what. And it shows which app already practises something – and where an app is still missing.",
      subjects: "These maps exist so far",
      subjectInfo: (strands, competencies) => `${strands} strands · ${competencies} building blocks`,
      subjectCovered: (n) => `${n} of them already practised by an app`,
      subjectCurricula: (n) => (n === 1 ? "1 curriculum captured" : `${n} curricula captured`),
      subjectOpen: "Open the map",
      subjectsMore: "More subjects will follow.",
      apps: {
        headline: "The map and the apps",
        steps: [
          "The map splits a subject into <b>building blocks</b>. Each has a short name and a sentence: “I can …”.",
          "Each app says which building blocks its pages practise.",
          "On the map, such a building block is <b>blue</b>. Dashed means: an app is still missing here.",
        ],
        build: "Build an app for a gap",
      },
      method: {
        tag: "To be honest",
        headline: "The map is a method of our own",
        intro: "There is no ready-made template that shows how the knowledge of a subject belongs together. So we came up with a method of our own.",
        reasons: [
          "<b>Curricula</b> set the order in which things are taught. Each German state has its own. They show only in part how the knowledge belongs together logically.",
          "The <b>KMK educational standards</b> describe what children should be able to do. But they do not exist for every subject.",
        ],
        ours: "So we sort the knowledge by how it belongs together logically: what builds on what? Within that, each state gets its own order. Choose a curriculum on a map to see its grades.",
        feedback: "Something is missing or in the wrong place?",
        feedbackLink: "Let us know",
        feedbackNote: "(GitHub issue, needs a GitHub account)",
        issueTitle: "Learning map: ",
      },
      modelHeadline: "How the map is built",
      modelLead: "Click a box in the picture to get the term explained.",
      pictureLabel: "Picture: how the parts of the map belong together",
      nodes: {
        fach: "e.g. Mathematics",
        strang: "e.g. Probability",
        baustein: "“I can …”",
        lehrplan: "e.g. Hesse, grammar school",
        quelle: "e.g. KMK standards",
        app: "on lernapps.net",
        seite: "of an app",
      },
      edges: {
        hasMany: "has several",
        placement: "placement",
        from: "comes from",
        staysIn: "stays in one",
        practises: "practises",
        requires: "builds on",
      },
      sentencesLead: "Read each arrow as a sentence:",
      sentences: [
        "A subject has several strands.",
        "A strand has several building blocks.",
        "A building block builds on other building blocks.",
        "A curriculum places a building block in grades (placement).",
        "A subject comes from a source.",
        "An app stays in one strand.",
        "An app has several pages.",
        "A page practises building blocks.",
      ],
      definitions: "All terms as a list",
      kind: "Term",
      example: "Example:",
      inPicture: "In the picture:",
      items: [
        {
          id: "fach",
          title: "Subject",
          text: "A school subject. Each subject has a learning map of its own.",
          example: "Mathematics, physics, music.",
          links: "A subject has several strands. Its strands and building blocks come from a source.",
        },
        {
          id: "strang",
          title: "Strand",
          text: "A part of the subject that runs over several school years. What is in it builds on itself.",
          example: "Algebra, geometry, probability.",
          links: "A strand has several building blocks. An app stays in one strand.",
        },
        {
          id: "baustein",
          title: "Building block",
          text: "One thing a child can learn, with a short name and a sentence “I can …”. Each building block belongs to exactly one strand.",
          example: "“I can calculate the percentage value.”",
          links: "A building block builds on other building blocks. A curriculum places it in grades. Pages of apps practise it.",
        },
        {
          id: "baut-auf",
          title: "builds on",
          text: "Building block B needs building block A first. This also holds across strands. Together they make the learning path. There is no fixed order within a strand.",
          example: "Exponential growth (strand Functions) builds on percentages (strand Arithmetic).",
          links: "The arrow leads from one building block to another.",
        },
        {
          id: "schritt",
          title: "Step",
          text: "Where a building block stands in the chain of “builds on” within its grade band. Step 1 has no prerequisite of the same grade band. Otherwise a building block stands one step below its deepest prerequisite of the same grade band. Everything in the same step is independent of each other; everything above comes first.",
          example: "Percentage (grade 7/8) builds on fractions (grade 5/6) and on the rule of three (grade 7/8, step 1). So it stands in grade 7/8, step 2.",
          links: "The step is not written for a building block, it is computed from “builds on” and the grade band. It has no box of its own in the picture.",
        },
        {
          id: "richtstufe",
          title: "Grade band",
          text: "Roughly in which two school years a building block is taught: grade 5/6, 7/8 or 9/10. Every building block has one. The map shows it when no curriculum is chosen or a curriculum does not place the building block.",
          example: "Tree diagram: grade band 7/8.",
          links: "The grade band is part of the building block. It has no box of its own in the picture.",
        },
        {
          id: "lehrplan",
          title: "Curriculum and placement",
          text: "A curriculum holds for one German state and one type of school. The placement says in which grade this curriculum teaches a building block. That can be several grades. We capture the curricula one by one.",
          example: "Tree diagram: curriculum Hesse, grammar school: grades 7 and 10.",
          links: "A curriculum places building blocks in grades.",
        },
        {
          id: "quelle",
          title: "Source",
          text: "Where the strands and building blocks of a subject come from. The source says how binding the map is.",
          example: "KMK educational standards in mathematics (2022). For subjects without standards, a subject association or one state's curriculum.",
          links: "A subject comes from a source.",
        },
        {
          id: "app",
          title: "App",
          text: "A learning app on lernapps.net. It stays in one strand and grows along the learning path with new versions.",
          example: "An app “Probability 5–10”.",
          links: "An app stays in one strand and has several pages.",
        },
        {
          id: "seite",
          title: "Page",
          text: "A page of an app. It practises one or more building blocks. That is how the map knows which building blocks are practised and where the gaps are.",
          example: "The page “Percentage value” of an app on percentages.",
          links: "A page belongs to an app and practises one or more building blocks.",
        },
      ],
      rulesHeadline: "Three rules",
      rules: [
        "Each building block belongs to exactly one strand.",
        "Each app stays in one strand and grows with new versions along the arrows “builds on”.",
        "When a building block is taught is set by the curriculum. Without a curriculum, the grade band holds.",
      ],
      data: "For AI assistants, each map is also available as data:",
    },

    subject: {
      title: (subject) => `Learning map ${subject} · lernapps.net`,
      titleCurriculum: (subject, curriculum) => `Learning map ${subject}, ${curriculum} · lernapps.net`,
      description: (subject) => `What there is to learn in ${subject}, when it is taught and which app already practises it.`,
      headline: (subject) => `Learning map ${subject}`,
      howTo: {
        headline: "How to read the map",
        all: "All terms and how they belong together",
        method: "Why this method?",
        items: [
          { term: "Strand", id: "strang", where: "a column", text: "A part of the subject that runs over several school years." },
          { term: "Building block", id: "baustein", where: "a box", text: "One thing a child can learn: “I can …”." },
          { term: "Grade band", id: "richtstufe", where: "a row", text: "Roughly when a building block is taught. Choose a curriculum to see its grades." },
          { term: "App", id: "app", where: "the colour", text: "Blue means covered: an app practises the building block. Dashed means a gap: no app practises it yet." },
        ],
      },
      when: {
        label: "What is taught when?",
        richtstufe: "Grade band (no curriculum)",
        curriculum: (land, schoolType) => `Curriculum ${land}, ${schoolType}`,
        missing: (land) => `Curriculum ${land} – not captured yet`,
        missingList: "Not captured yet:",
        current: "(chosen)",
      },
      mode: {
        richtstufe:
          "You see the grade band: roughly in which two school years a building block is taught. Each German state sets this a little differently. Choose a curriculum, and the map sorts the building blocks by its grades.",
        curriculum: (name, placed, total) =>
          `You see the curriculum ${name}. It places ${placed} of ${total} building blocks in a grade. A building block stands in the first grade in which it is taught. “Again in grade …” says when the curriculum takes it up again. Building blocks without a grade stay in the striped row of their grade band.`,
      },
      legend: { covered: "Covered", gap: "Gap" },
      filter: "Show building blocks",
      corner: "Grade ↓ · Strand →",
      order: { label: "Order the rows", grades: "By grade", steps: "By grade and chain" },
      gridLabel: (subject) => `Learning map ${subject}: building blocks by strand and grade`,
      noGrade: "no grade yet",
      count: (covered, total) => `${covered} of ${total} building blocks practised`,
      again: (grades) => `again in grade ${grades}`,
      hint: "Click a building block to see what it builds on, when it is taught and which app practises it.",
      source: "Strands and building blocks come from:",
      json: "The map as data (JSON)",
      details: {
        kind: (strand) => `Building block · ${strand}`,
        richtstufe: "Grade band",
        unplaced: (band) => `not placed yet, the grade band ${band} holds`,
        requires: "Builds on",
        requiresNone: "no other building block",
        practised: "Practised in",
        practisedNone: "no app yet – a gap",
        more: "All about this building block",
      },
    },

    strand: {
      title: (strand, subject) => `${strand} · Learning map ${subject} · lernapps.net`,
      description: (strand, subject) => `The strand ${strand} in ${subject}: its building blocks by grade and the apps that practise them.`,
      whatIs: "Strand · what is that?",
      lead: "The building blocks are sorted by grade band. What a building block builds on is on its own page.",
      gridLabel: (strand) => `Building blocks and apps in the strand ${strand}, by grade band`,
      apps: "Apps in this strand",
      gap: "Gap · no app yet",
      barCount: (n, total) => `${n} of ${total} building blocks`,
      build: {
        headline: "Build an app for this strand",
        body: "An app stays in one strand. It starts with one building block and grows along the learning path with each new version, for example from grade 5 to 10.",
        link: "Build with an AI assistant",
      },
    },

    steps: {
      title: (subject) => `Learning map ${subject} by grade and chain · lernapps.net`,
      description: (subject) => `What builds on what in ${subject}, grade by grade, step by step.`,
      headline: (subject) => `Learning map ${subject} by grade and chain`,
      lead: "The rows go by grade: first 5/6, then 7/8, then 9/10. Within a grade, a building block stands one step below its deepest prerequisite of the same grade. So everything a building block needs stands above it. Everything in the same step is independent of each other.",
      corner: "Grade and step ↓ · Strand →",
      gridLabel: (subject) => `Learning map ${subject}: building blocks by strand, grade and step`,
      row: (step) => `Step ${step}`,
      place: (band, step) => `Grade ${band} · step ${step}`,
      hint: "Click a building block to see what it builds on and what builds on it, step by step.",
      alone: {
        tag: "stands alone",
        placed: "Every building block is placed in the chain.",
        count: (n) => (n === 1 ? "1 building block stands alone:" : `${n} building blocks stand alone:`),
        why: "They have no prerequisite, and nothing builds on them.",
      },
      chain: {
        headline: "The chain",
        empty: "Choose a building block in the map to see its chain here.",
        kind: (strand, place) => `${strand} · ${place}`,
        before: "Builds on",
        after: "Built on by",
        nothing: "none",
        page: "To the page of the building block",
        clear: "Clear the choice",
      },
      howTo: [
        { term: "Strand", id: "strang", where: "a column", text: "A part of the subject that runs over several school years." },
        { term: "Building block", id: "baustein", where: "a box", text: "One thing a child can learn: “I can …”." },
        { term: "Step", id: "schritt", where: "a row", text: "Where a building block stands in its grade in the chain of “builds on”. Everything in the same step is independent of each other; everything above comes first." },
        { term: "App", id: "app", where: "the colour", text: "Blue means covered: an app practises the building block. Dashed means gap: no app practises it yet." },
      ],
    },

    competency: {
      quote: (text) => `“${text}”`,
      title: (name, subject) => `${name} · Learning map ${subject} · lernapps.net`,
      whatIs: "Building block · what is that?",
      strand: "Strand",
      source: "Source",
      richtstufe: "Grade band",
      path: {
        headline: "The chain",
        lead: "What you need before and what comes after, step by step.",
        requires: "Builds on",
        direct: "directly",
        self: "This building block",
        place: (band, step) => `Grade ${band} · step ${step}`,
        requiredBy: "Built on directly by",
        requiresNone: "It builds on no other building block.",
        requiredByNone: "No building block builds on it yet.",
        further: (n, steps) => `After that, ${n === 1 ? "1 more building block builds" : `${n} more building blocks build`} on it in ${steps === 1 ? "1 further step" : `${steps} further steps`}.`,
        furtherLink: "The whole chain in the map by grade and chain",
      },
      when: {
        headline: "When is it taught?",
        body: "Each curriculum sets in which grade a building block is taught. Without a chosen curriculum, the map shows the grade band.",
        head: { which: "Placement", grade: "Grade", unit: "In the curriculum", state: "Status" },
        richtstufe: "Grade band",
        standard: "holds where no curriculum is chosen or captured",
        catalog: "kept in the catalog",
        unit: (unit) => `Unit ${unit}`,
        captured: "captured",
        unplaced: "not placed yet",
        others: "Other states",
        missing: "not captured yet",
      },
      apps: {
        headline: "Which app practises it?",
        none: "No app practises this building block yet. That is a gap.",
        appLink: "To the app",
        pages: "Pages that practise it:",
        build: "Do you have an idea how to practise it?",
        buildLink: "Build an app for this strand",
      },
    },

    vocabulary: {
      title: (subject) => `Basic vocabulary ${subject} · learning map · lernapps.net`,
      description: (subject) => `The words that come first in ${subject}, by level A1 and A2, independent of any textbook.`,
      headline: (subject) => `Basic vocabulary ${subject}`,
      lead: "These words come first, independent of any textbook. The level says how far a word is: A1 first, then A2. Which words a page needs follows from its exercises.",
      principles: {
        headline: "How an app uses the list",
        items: [
          "It starts from children's everyday life: family, friends, school, food, home, free time.",
          "It does not get hard too early: short sentences in the present first, one new thing per exercise.",
          "It assumes the words of the levels below and introduces each new word on the page with its meaning.",
          "A word above the level or outside the list only when the situation needs it, explained where it appears.",
        ],
      },
      count: (n) => `${n} words`,
      levelHeadline: (level, n) => `Level ${level} · ${n} words`,
      head: { word: "Word", pos: "Part of speech", note: "Note" },
      corrected: "corrected",
      source: "Source:",
      licence: (licence) => `Licence of the list: ${licence}. The word list is derived from the source.`,
      cite: "Please cite:",
      link: "Basic vocabulary",
      linkLead: "Which words come first:",
      pos: { NOM: "noun", VER: "verb", ADJ: "adjective", ADV: "adverb", PRO: "pronoun", PRP: "preposition", KON: "conjunction", INT: "interjection", NUM: "numeral", "DET:ART": "article", "DET:POS": "possessive", "PRP:det": "preposition with article" },
    },

    lands: {
      BW: "Baden-Württemberg",
      BY: "Bavaria",
      BE: "Berlin",
      BB: "Brandenburg",
      HB: "Bremen",
      HH: "Hamburg",
      HE: "Hesse",
      MV: "Mecklenburg-Western Pomerania",
      NI: "Lower Saxony",
      NW: "North Rhine-Westphalia",
      RP: "Rhineland-Palatinate",
      SL: "Saarland",
      SN: "Saxony",
      ST: "Saxony-Anhalt",
      SH: "Schleswig-Holstein",
      TH: "Thuringia",
    },
  },
};

addMails(en);

export default en;
