"use strict";

const pages = [
  ["explore", "Explore Skills Page", "discover"],
  ["courses", "Browse / Courses Page", "bookmark"],
  ["dashboard", "User Dashboard", "activity"],
  ["skill", "Skill Details Page", "star"],
  ["teach", "Create / Teach Skill Page", "plus"],
  ["profile", "Profile Page", "users"],
  ["messages", "Messages / Notifications", "bell"],
  ["settings", "Settings Page", "settings"],
  ["login", "Login Page", "account"],
  ["signup", "Sign Up Page", "plus"],
  ["contact", "About / Contact Page", "message"],
];

const categories = ["Programming", "Design", "Marketing", "Others"];
const skills = [
  { id: "react", title: "React", icon: "⚛", color: "blue", category: "Programming", description: "Learn how to build interactive interfaces with components, JSX, and state.", lessons: ["Components and JSX", "Props and state", "Build a small interface"] },
  { id: "python", title: "Python", icon: "Py", color: "orange", category: "Programming", description: "Write your first Python programs and practice with small, practical exercises.", lessons: ["Variables and types", "Loops and functions", "Write a command-line program"] },
  { id: "ui-ux", title: "UI/UX Design", icon: "✦", color: "purple", category: "Design", description: "Turn a user need into a wireframe and test an interactive prototype.", lessons: ["User research", "Wireframes", "Prototype and test"] },
  { id: "data", title: "Data Science", icon: "▥", color: "teal", category: "Others", description: "Explore a dataset, find patterns, and present your findings in a chart.", lessons: ["Explore a dataset", "Clean your data", "Visualize your findings"] },
  { id: "web", title: "Web Development", icon: "</>", color: "orange", category: "Programming", description: "Build a responsive website using HTML, CSS, and JavaScript.", lessons: ["Semantic HTML", "Responsive layouts", "Add interactivity"] },
  { id: "marketing", title: "Digital Marketing", icon: "↗", color: "purple", category: "Marketing", description: "Plan a campaign and choose metrics that help you measure results.", lessons: ["Define an audience", "Plan content", "Measure a campaign"] },
  { id: "guitar", title: "Guitar", icon: "♪", color: "blue", category: "Others", description: "Play your first chords and practice a simple strumming pattern.", lessons: ["Tune your guitar", "Learn three chords", "Practice a strumming pattern"] },
  { id: "spanish", title: "Spanish", icon: "ES", color: "purple", category: "Others", description: "Practice basic Spanish greetings and introduce yourself in conversation.", lessons: ["Greetings", "Introduce yourself", "Ask simple questions"] },
  { id: "next", title: "Next.js Basics", icon: "N", color: "purple", category: "Programming", description: "Build on your React skills with routing and layouts in Next.js.", lessons: ["Project structure", "Pages and layouts", "Data and navigation"] },
  { id: "cybersecurity", title: "Cybersecurity", icon: "CS", color: "blue", category: "Programming", description: "Protect systems and networks by learning security fundamentals, threats, and defensive practices.", lessons: ["Security fundamentals", "Network protection", "Threat response"] },
  { id: "cloud", title: "Cloud Computing", icon: "CL", color: "teal", category: "Programming", description: "Deploy and manage scalable applications with modern cloud platforms and services.", lessons: ["Cloud foundations", "Compute and storage", "Deploy an application"] },
  { id: "ai", title: "AI & Machine Learning", icon: "AI", color: "purple", category: "Programming", description: "Build intelligent solutions using machine learning concepts, data, and model evaluation.", lessons: ["Machine learning basics", "Training models", "Evaluating predictions"] },
  { id: "devops", title: "DevOps", icon: "DV", color: "orange", category: "Programming", description: "Automate software delivery with CI/CD, containers, monitoring, and infrastructure tools.", lessons: ["CI/CD pipelines", "Containers", "Monitoring releases"] },
  { id: "fullstack", title: "Full Stack Development", icon: "FS", color: "blue", category: "Programming", description: "Create complete web applications using frontend, backend, APIs, and databases.", lessons: ["Frontend development", "Backend APIs", "Database integration"] },
  { id: "mobile", title: "Mobile App Development", icon: "MB", color: "teal", category: "Programming", description: "Design and build mobile applications for Android and iOS platforms.", lessons: ["Mobile UI", "App navigation", "Device data and APIs"] },
  { id: "blockchain", title: "Blockchain", icon: "BC", color: "purple", category: "Programming", description: "Understand distributed ledgers, smart contracts, wallets, and decentralized applications.", lessons: ["Blockchain concepts", "Smart contracts", "Build a dApp"] },
  { id: "dataanalytics", title: "Data Analytics", icon: "DA", color: "orange", category: "Others", description: "Turn raw data into useful insights using analysis, SQL, and dashboards.", lessons: ["SQL queries", "Data analysis", "Build a dashboard"] },
  { id: "qa", title: "Software Testing & QA", icon: "QA", color: "blue", category: "Programming", description: "Find defects and improve software quality with manual and automated testing.", lessons: ["Test planning", "Automation basics", "Bug reporting"] },
  { id: "ethicalhacking", title: "Ethical Hacking", icon: "EH", color: "teal", category: "Programming", description: "Learn authorized testing techniques to identify and fix application vulnerabilities.", lessons: ["Reconnaissance", "Vulnerability testing", "Security reporting"] },
];

const courses = [
  { id: "react", title: "React for Beginners", level: "Beginner", duration: "5 hours" },
  { id: "python", title: "Python Programming", level: "Beginner", duration: "6 hours" },
  { id: "ui-ux", title: "Web Design Basics", level: "Beginner", duration: "4 hours" },
  { id: "data", title: "Data Science Essentials", level: "Intermediate", duration: "7 hours" },
  { id: "next", title: "Next.js Basics", level: "Advanced", duration: "6 hours" },
  { id: "cybersecurity", title: "Cybersecurity Foundations", level: "Intermediate", duration: "8 hours" },
  { id: "cloud", title: "Cloud Computing Fundamentals", level: "Beginner", duration: "7 hours" },
  { id: "ai", title: "AI & Machine Learning", level: "Advanced", duration: "10 hours" },
  { id: "devops", title: "DevOps Engineering", level: "Intermediate", duration: "9 hours" },
  { id: "fullstack", title: "Full Stack Development", level: "Advanced", duration: "12 hours" },
  { id: "mobile", title: "Mobile App Development", level: "Intermediate", duration: "8 hours" },
  { id: "blockchain", title: "Blockchain Development", level: "Advanced", duration: "9 hours" },
  { id: "dataanalytics", title: "Data Analytics with SQL", level: "Beginner", duration: "7 hours" },
  { id: "qa", title: "Software Testing & QA", level: "Beginner", duration: "6 hours" },
  { id: "ethicalhacking", title: "Ethical Hacking Basics", level: "Intermediate", duration: "8 hours" },
];

const exampleProfile = {
  name: "Vamsi Krishna", email: "vamsi@example.com", role: "Full Stack Developer | Learner",
  bio: "I enjoy building websites and learning new tools with other developers.",
};

const demoMentors = [
  { id: "anika", name: "Anika Rao", focus: "UI/UX Design", initials: "AR" },
  { id: "mateo", name: "Mateo Silva", focus: "Web Development", initials: "MS" },
  { id: "leena", name: "Leena Shah", focus: "Product Design", initials: "LS" },
];

const defaultState = {
  profile: exampleProfile, shared: [], progress: { react: [0, 1], python: [], "ui-ux": [] },
  preferences: { visibility: true, notifications: true }, read: [], bookmarks: [], activity: [], signedIn: false,
};

const storageKey = "skillswap-preview-v1";

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return { ...defaultState, ...saved };
  } catch {
    return { ...defaultState };
  }
}

let state = loadState();
document.documentElement.dataset.theme = state.theme === "light" ? "light" : "dark";

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function endDemoSession(status) {
  state.signedIn = false;
  if (saveState()) return true;
  state.signedIn = true;
  status.textContent = "Could not log out. Please try again.";
  return false;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

const current = document.body.dataset.page || "index";
const content = document.querySelector("[data-page-content]");
const query = new URLSearchParams(location.search);
const focusedHomeView = query.get("from") === "home";
document.body.classList.toggle("focused-home-view", focusedHomeView);
const pageTabHistory = [];

function pageLink(page, label, className = "") {
  const active = current === page ? ' aria-current="page"' : "";
  return `<a href="${page}.html" class="${className}"${active}>${label}</a>`;
}

function keyHint(keys) {
  return `<kbd class="key-hint">${keys}</kbd>`;
}

function renderHeader() {
  const letterSegmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter() : null;
  const animatedLetters = text => {
    const letters = letterSegmenter
      ? Array.from(letterSegmenter.segment(text), ({ segment }) => segment)
      : Array.from(text);
    return letters.map((letter, index) =>
      `<span style="--letter-delay: ${index * 65}ms">${escapeHtml(letter)}</span>`).join("");
  };
  const currentView = `${current}.html${location.search}`;
  const activeLanguage = Object.hasOwn(skillSwapLanguages, state.language) ? state.language : "en";
  const languageKeys = { en: "E", te: "T", hi: "H", ta: "T", kn: "K" };
  const languageTriggerKey = code => languageKeys[code] === "T" ? "⇧T" : languageKeys[code];
  const languageKeyLabel = code => code === "ta" ? "T + T" : languageKeys[code];
  const mainLinks = [
    ["explore.html", "Discover", "discover"],
    ["exchanges.html", "My Trades", "trades", undefined, "E"],
    ["messages.html", "Messages", "message"],
    ["settings.html", "Settings", "settings"],
  ];
  const categoryLinks = [
    ["explore.html", "All Skills", "category", getSkills().length],
    ["explore.html?category=Design", "Designing", "star", getSkills().filter(skill => skill.category === "Design").length],
    ["explore.html?category=Programming", "Coding", "code", getSkills().filter(skill => skill.category === "Programming").length],
    ["explore.html?category=Marketing", "Marketing", "activity", getSkills().filter(skill => skill.category === "Marketing").length],
    ["explore.html?category=Others", "Others", "category", getSkills().filter(skill => skill.category === "Others").length],
  ];
  const link = (href, label, symbol, count, shortcut) => `<a href="${href}"${href === currentView ? ' aria-current="page"' : ""}>
    ${icon(symbol)}<span>${label}</span>${count === undefined ? "" : `<small>${count}</small>`}${shortcut ? keyHint(shortcut) : ""}</a>`;
  const directoryLink = ([page, label, symbol]) => {
    const shortcut = { profile: "P", messages: "N", contact: "C + C" }[page];
    return `<li>${pageLink(page, `${icon(symbol)}<span>${label}</span>${shortcut ? keyHint(shortcut) : ""}`)}</li>`;
  };
  const morePages = pages.slice(5).filter(([page]) => page !== "login" && page !== "signup");
  const shell = document.querySelector("[data-site-header]");
  const profileAvatar = state.signedIn && state.profile.photo
    ? `<img src="${escapeHtml(state.profile.photo)}" alt="">` : icon("users");
  const mentorAccount = state.signedIn ? state.profile.email.toLowerCase() : "";
  const followedMentors = () => state.mentorFollows?.[mentorAccount] ?? [];
  const accountChoices = `
    <button type="button" data-account-mode="login" aria-haspopup="dialog">Login</button>
    <button type="button" data-account-mode="signup" aria-haspopup="dialog">Sign Up</button>`;
  const brand = `<button type="button" id="menu-toggle" class="wordmark" aria-label="SkillSwap navigation" aria-expanded="false" aria-controls="side-panel">
    <span class="brand-icon" aria-hidden="true">
      <img class="brand-art" src="assets/skillswap-logo.jpeg" width="457" height="375" alt="">
    </span></button>`;
  shell.innerHTML = `
    <header class="brand-bar">
      <div class="header-brand">${brand}<span class="header-home"><a href="index.html" class="header-name" aria-label="SkillSwap"><span class="header-letter-loop" aria-hidden="true">${animatedLetters("SkillSwap")}</span></a></span></div>
      <div class="header-shortcuts" role="group" aria-label="Navbar shortcuts">
        <div class="header-slot">
          <button class="header-shortcut" id="search-trigger" type="button" aria-label="Search everything" title="Search everything (S)" aria-keyshortcuts="S /" aria-controls="search-island" aria-expanded="false">
            ${icon("discover")}${keyHint("S")}
          </button>
          <div class="header-island" id="search-island" tabindex="-1" hidden>
            <div class="header-island-line" role="status"><span>Search everything</span></div>
            <form class="header-search" id="header-search" action="explore.html" role="search" hidden>
              <input name="topic" type="search" aria-label="Search everything" aria-controls="search-suggestions" autocomplete="off" placeholder="Search everything" value="${escapeHtml(current === "explore" ? query.get("topic") : "")}">
              <span class="header-search-label header-letter-loop" aria-hidden="true" translate="no"></span>
              <button type="submit" aria-label="Search">${icon("discover")}</button>
              ${current === "explore" && query.get("view") === "offered" ? '<input type="hidden" name="view" value="offered">' : ""}
            </form>
          </div>
          <div id="search-suggestions" class="search-suggestions" role="region" aria-label="Search results" hidden></div>
        </div>
        <div class="header-slot">
          <button class="header-shortcut" id="account-trigger" type="button" aria-label="Login" title="Login (L)" aria-keyshortcuts="L" aria-controls="account-notice" aria-expanded="false">
            ${icon("account")}${keyHint("L")}
          </button>
          <div class="header-island" id="account-notice" tabindex="-1" hidden>
            <div class="header-island-line">
              ${accountChoices}
              ${state.signedIn ? '<button type="button" id="island-logout">Logout</button>' : ""}
            </div>
            <p class="header-notice-error" role="status"></p>
          </div>
        </div>
        <div class="header-slot">
          <button class="header-shortcut" id="support-trigger" type="button" aria-label="Connections" title="Connections (C)" aria-keyshortcuts="C" aria-controls="support-popup" aria-expanded="false">
            ${icon("users")}${keyHint("C")}
          </button>
          <div class="header-island" id="support-popup" tabindex="-1" hidden>
            <div class="header-island-line">
              <a href="contact.html#help-center">Help Center</a>
            </div>
          </div>
        </div>
        <div class="header-slot">
          <button class="header-shortcut" id="language-trigger" type="button" aria-label="Change language" title="${skillSwapLanguages[activeLanguage]} (${languageTriggerKey(activeLanguage)})" aria-haspopup="dialog" aria-controls="language-popup" aria-expanded="false">
            ${icon("globe")}${keyHint(languageTriggerKey(activeLanguage))}
          </button>
          <div class="header-island" id="language-notice" tabindex="-1" hidden>
            <div class="header-island-line" role="status"><span>Languages</span></div>
          </div>
        </div>
        <div class="header-slot">
          <button class="header-shortcut" id="theme-trigger" type="button" aria-label="Theme" title="Theme (T)" aria-keyshortcuts="T" aria-controls="theme-notice" aria-expanded="false">
            ${icon("theme")}${keyHint("T")}
          </button>
          <div class="header-island" id="theme-notice" tabindex="-1" hidden>
            <div class="header-island-line">
              <button type="button" data-theme-choice="dark" aria-keyshortcuts="D" aria-pressed="${state.theme !== "light"}">Dark Mode</button>
              <button type="button" data-theme-choice="light" aria-keyshortcuts="L" aria-pressed="${state.theme === "light"}">Light Mode</button>
            </div>
          </div>
        </div>
      </div>
      <div class="header-actions">
        <div class="notification-slot">
          <a class="header-action header-notifications" id="notification-trigger" href="messages.html?tab=notifications" aria-label="Notifications" title="Notifications" aria-keyshortcuts="N" aria-controls="notification-notice" aria-expanded="false">
            ${icon("bell")}${keyHint("N")}<span class="header-unread" aria-hidden="true">0</span>
          </a>
          <div class="header-island" id="notification-notice" tabindex="-1" hidden>
            <div class="header-island-line" role="status">
              <span class="notification-label">
                <span class="notification-label-copy">Notifications</span>
                <span class="notification-label-animation header-letter-loop" aria-hidden="true" translate="no"></span>
              </span>
            </div>
          </div>
        </div>
        <div class="profile-slot">
          <a class="header-action header-profile" id="profile-trigger" href="profile.html" aria-label="Profile" aria-keyshortcuts="P Shift+P" aria-controls="profile-toolbar" aria-expanded="false">
            ${profileAvatar}${keyHint("P")}
          </a>
          <div class="profile-toolbar" id="profile-toolbar" role="region" aria-labelledby="profile-toolbar-title" tabindex="-1" hidden>
            <div class="profile-toolbar-heading">
              <h2 id="profile-toolbar-title">Profile</h2>
              <button type="button" id="profile-close" aria-label="Close"><span aria-hidden="true">&times;</span></button>
            </div>
            <div class="profile-toolbar-identity">
              <span class="profile-toolbar-avatar" aria-hidden="true">${profileAvatar}</span>
              ${state.signedIn ? `<strong translate="no">${escapeHtml(state.profile.name)}</strong>
                ${state.profile.role ? `<p translate="no">${escapeHtml(state.profile.role)}</p>` : ""}` : "<strong>Sign in to SkillSwap</strong>"}
            </div>
            <section class="profile-progress" aria-labelledby="profile-progress-title">
              <h3 id="profile-progress-title">${state.signedIn ? "Learning Progress" : "Sample Progress"}</h3>
              <ul class="profile-stats"></ul>
            </section>
            <section class="profile-mentors" aria-labelledby="profile-mentors-title">
              <h3 id="profile-mentors-title">Your Mentor</h3>
              <ul>
                ${demoMentors.map(({ id, name, focus, initials }) => {
                  const followed = followedMentors().includes(id);
                  return `<li>
                    <span class="profile-mentor-avatar" aria-hidden="true">${initials}</span>
                    <div id="profile-mentor-${id}"><strong translate="no">${name}</strong><small>${focus}</small></div>
                    <button type="button" data-follow-mentor="${id}" aria-describedby="profile-mentor-${id}" aria-pressed="${followed}">${followed ? "Following" : "Follow"}</button>
                  </li>`;
                }).join("")}
              </ul>
            </section>
            <section class="profile-suggestions" aria-labelledby="profile-suggestions-title">
              <h3 id="profile-suggestions-title">Suggested Skills</h3>
              <ul></ul>
              ${pageLink("courses", "Browse all courses")}
            </section>
            <div class="profile-toolbar-actions">
              ${state.signedIn ? `${pageLink("profile", "View Profile")} ${pageLink("settings", "Settings")}
                <button type="button" id="profile-logout">Logout</button>` : `${pageLink("login", "Login")} ${pageLink("signup", "Sign Up")}`}
            </div>
            <p class="header-notice-error" role="status"></p>
          </div>
        </div>
      </div>
    </header>
    <dialog class="header-dialog account-popup" id="account-popup" aria-label="Account options" aria-describedby="account-page-keys">
      <p id="account-page-keys"><span>Use Tab to move between options.</span> <span>Press L or Enter once for Login, or twice for Sign Up.</span></p>
      <div class="account-modes" role="group" aria-label="Account options" tabindex="-1">
        <button type="button" data-account-mode="login" aria-pressed="true">Login</button>
        <button type="button" data-account-mode="signup" aria-pressed="false">Sign Up</button>
      </div>
      <div class="account-preview lamp-login lamp-dimmed">
        <form id="island-auth-form" class="stacked-form">
          ${demoAuthFields(false, "island-", true)}
          <button type="submit" class="button button-primary">Sign In</button>
          <p role="status"></p>
        </form>
        ${loginLamp("island-lamp-switch")}
      </div>
      <section class="account-providers" aria-labelledby="account-providers-title">
        <h2 id="account-providers-title">Login with</h2>
        <ul class="account-provider-list" role="list">
          <li><span class="account-provider" role="img" aria-label="Google" title="Google">${icon("google")}</span></li>
          <li><button class="account-provider account-provider-mail" type="button" id="account-email" aria-label="Sign in with email" title="Email" tabindex="-1">${icon("mail")}</button></li>
          <li><span class="account-provider social-facebook" role="img" aria-label="Facebook" title="Facebook">${icon("facebook")}</span></li>
          <li><span class="account-provider" role="img" aria-label="TikTok" title="TikTok">${icon("tiktok")}</span></li>
          <li><span class="account-provider social-linkedin" role="img" aria-label="LinkedIn" title="LinkedIn">${icon("linkedin")}</span></li>
          <li><span class="account-provider social-whatsapp" role="img" aria-label="WhatsApp" title="WhatsApp">${icon("whatsapp")}</span></li>
        </ul>
      </section>
      <form method="dialog"><button class="button button-outline" type="submit" tabindex="-1">Close</button></form>
    </dialog>
    <dialog class="header-dialog language-popup" id="language-popup" aria-labelledby="language-title">
      <div class="header-support-title">${icon("globe")}<h2 id="language-title">Choose a language</h2></div>
      <ul translate="no">${Object.entries(skillSwapLanguages).map(([code, name]) =>
        `<li><button type="button" data-language="${code}" lang="${code}" aria-pressed="${code === activeLanguage}"${code === activeLanguage ? " autofocus" : ""}><span>${name}</span>${keyHint(languageKeyLabel(code))}</button></li>`).join("")}</ul>
      <p role="status"></p>
      <form method="dialog"><button class="button button-outline" type="submit">Close</button></form>
    </dialog>
    <button type="button" class="drawer-backdrop" id="drawer-backdrop" aria-label="Close navigation" hidden></button>
    <aside id="side-panel" class="side-panel" aria-label="SkillSwap options" tabindex="-1" hidden>
      <a href="index.html" class="side-brand" tabindex="-1" aria-label="SkillSwap"><span class="header-letter-loop" aria-hidden="true">${animatedLetters("SkillSwap")}</span></a>
      <nav class="side-menu" aria-label="Main navigation">${mainLinks.map(item => link(...item)).join("")}</nav>
      <nav class="side-categories" aria-label="Skill categories">
        <h2>Categories</h2>
        ${categoryLinks.map(item => link(...item)).join("")}
      </nav>
      <nav class="page-directory" aria-label="SkillSwap pages">
        <h2>Pages</h2>
        <ul class="page-links">
          ${directoryLink(["index", "Landing / Home Page", "home"])}
          ${pages.slice(0, 5).map(directoryLink).join("")}
          <li>
            <details class="more-options"${morePages.some(([page]) => page === current) ? " open" : ""}>
              <summary>${icon("category")}<span>More options</span></summary>
              <ul>${morePages.map(directoryLink).join("")}</ul>
            </details>
          </li>
        </ul>
      </nav>
      ${state.signedIn ? `<div class="side-account"><button class="button button-outline" type="button" id="logout">${icon("account")} Logout</button><p id="logout-status" role="status"></p></div>` : ""}
    </aside>`;
  const toggle = document.querySelector("#menu-toggle");
  const panel = document.querySelector("#side-panel");
  const backdrop = document.querySelector("#drawer-backdrop");
  const navbar = shell.querySelector(".brand-bar");
  const updateNavbarHeight = () => shell.style.setProperty("--navbar-height", `${navbar.offsetHeight}px`);
  updateNavbarHeight();
  new ResizeObserver(updateNavbarHeight).observe(navbar);
  const support = shell.querySelector("#support-popup");
  const supportTrigger = shell.querySelector("#support-trigger");
  const searchTrigger = shell.querySelector("#search-trigger");
  const accountTrigger = shell.querySelector("#account-trigger");
  const languageTrigger = shell.querySelector("#language-trigger");
  const themeTrigger = shell.querySelector("#theme-trigger");
  const themeNotice = shell.querySelector("#theme-notice");
  const notificationTrigger = shell.querySelector("#notification-trigger");
  const notificationNotice = shell.querySelector("#notification-notice");
  const notificationCopy = notificationNotice.querySelector(".notification-label-copy");
  const notificationAnimation = notificationNotice.querySelector(".notification-label-animation");
  const updateNotificationLabel = () => {
    notificationAnimation.innerHTML = animatedLetters(notificationCopy.textContent);
  };
  updateNotificationLabel();
  new MutationObserver(updateNotificationLabel).observe(notificationCopy, {
    childList: true, characterData: true, subtree: true,
  });
  const profileTrigger = shell.querySelector("#profile-trigger");
  const profileToolbar = shell.querySelector("#profile-toolbar");
  const profileStatus = profileToolbar.querySelector("[role=status]");
  const accountNotice = shell.querySelector("#account-notice");
  const accountPopup = shell.querySelector("#account-popup");
  const searchIsland = shell.querySelector("#search-island");
  const languageNotice = shell.querySelector("#language-notice");
  const languagePopup = shell.querySelector("#language-popup");
  const accountStatus = accountNotice.querySelector(".header-notice-error");
  const languageStatus = languagePopup.querySelector('[role="status"]');
  const languageButtons = [...languagePopup.querySelectorAll("[data-language]")];
  const languageShortcutTimers = new Map();
  const clearLanguageShortcutTimers = () => {
    for (const timer of languageShortcutTimers.values()) clearTimeout(timer);
    languageShortcutTimers.clear();
  };
  const handleRepeatedShortcut = (key, action, repeatAction = openLanguages) => {
    if (languageShortcutTimers.has(key)) {
      clearTimeout(languageShortcutTimers.get(key));
      languageShortcutTimers.delete(key);
      repeatAction();
      return;
    }
    const timer = setTimeout(() => {
      languageShortcutTimers.delete(key);
      action();
    }, 350);
    languageShortcutTimers.set(key, timer);
  };
  let activeNotice;
  let accountPageTimer;
  let accountPageKey;
  let accountSubmitTimer;

  const selectLanguage = language => {
    if (!Object.hasOwn(skillSwapLanguages, language)) return;
    clearLanguageShortcutTimers();
    const previousLanguage = state.language;
    state.language = language;
    if (!saveState()) {
      state.language = previousLanguage;
      if (!languagePopup.open) openLanguages();
      languageStatus.textContent = "Could not save your language preference.";
      return;
    }
    languageTrigger.querySelector("kbd").textContent = languageTriggerKey(language);
    languageTrigger.title = `${skillSwapLanguages[language]} (${languageTriggerKey(language)})`;
    localizeSkillSwap(language);
    for (const button of languageButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    }
    dismissLanguages();
  };
  languagePopup.addEventListener("click", event => {
    selectLanguage(event.target.closest("[data-language]")?.dataset.language);
  });
  const languageClose = languagePopup.querySelector('button[type="submit"]');
  languagePopup.addEventListener("keydown", event => {
    if (event.key !== "Tab") return;
    const first = languageButtons[0];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      languageClose.focus();
    } else if (!event.shiftKey && document.activeElement === languageClose) {
      event.preventDefault();
      first.focus();
    }
  });
  let closeTimer;
  const homeCardKeys = {
    r: ["profile.html", "index.html#recent-exchanges"],
  };
  const homeCardTimers = new Map();
  function setNavigationOpen(open, focusPanel = true) {
    const wasOpen = toggle.getAttribute("aria-expanded") === "true";
    clearTimeout(closeTimer);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("navigation-open", open);
    if (open) {
      closeNotice();
      closeProfile();
      closeHoverOptions();
      panel.hidden = false;
      backdrop.hidden = false;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (toggle.getAttribute("aria-expanded") !== "true") return;
          panel.classList.add("is-open");
          backdrop.classList.add("is-open");
          if (!wasOpen && focusPanel) panel.focus({ preventScroll: true });
        });
      });
    } else {
      panel.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      closeTimer = setTimeout(() => {
        panel.hidden = true;
        backdrop.hidden = true;
      }, 320);
    }
  }
  toggle.addEventListener("click", event => {
    if (event.detail > 1) return;
    setNavigationOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  backdrop.addEventListener("click", () => setNavigationOpen(false));
  document.addEventListener("click", event => {
    if (event.target.closest("#notification-trigger") &&
        !event.defaultPrevented && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      event.preventDefault();
      openNotifications();
      return;
    }
    if (activeNotice && !activeNotice.slot.contains(event.target) && !languagePopup.open && !accountPopup.contains(event.target)) closeNotice();
    if (!panel.hidden && !panel.contains(event.target) && !toggle.contains(event.target)) setNavigationOpen(false);
    if (!profileTrigger.parentElement.contains(event.target)) closeProfile();
  });
  const searchForm = shell.querySelector("#header-search");
  const searchInput = searchForm.elements.topic;
  const searchLabel = searchForm.querySelector(".header-search-label");
  const updateSearchLabel = () => {
    searchLabel.innerHTML = animatedLetters(searchInput.placeholder);
  };
  updateSearchLabel();
  new MutationObserver(updateSearchLabel).observe(searchInput, { attributeFilter: ["placeholder"] });
  const suggestions = shell.querySelector("#search-suggestions");
  const searchCopy = searchIsland.querySelector(".header-island-line");
  updateNotificationBadge();

  const showSuggestions = () => {
    const words = searchInput.value.trim().toLowerCase().split(/\s+/);
    const matches = text => words.every(word => text.toLowerCase().includes(word));
    const courseResults = courses.filter(course => matches(`${course.title} ${course.level}`));
    const skillResults = getSkills().filter(skill => matches(`${skill.title} ${skill.category} ${skill.description}`));
    const resultList = (label, items) => items.length
      ? `<h3>${label}</h3><ul>${items.map(item =>
          `<li><a href="${skillUrl(item.id)}" translate="no">${escapeHtml(item.title)}</a></li>`).join("")}</ul>`
      : "";
    suggestions.innerHTML = resultList("Courses", courseResults) + resultList("Skills", skillResults)
      || "<p>No matching courses or skills</p>";
    suggestions.insertAdjacentHTML("beforeend", pageLink("courses", "Browse all courses", "search-browse"));
    suggestions.hidden = false;
  };
  searchInput.addEventListener("input", showSuggestions);
  searchInput.addEventListener("focus", showSuggestions);
  searchInput.closest(".header-slot").addEventListener("keydown", event => {
    if (activeNotice?.notice !== searchIsland || suggestions.hidden || !["ArrowDown", "ArrowUp"].includes(event.key)) return;
    const links = [...suggestions.querySelectorAll("a")];
    const index = links.indexOf(document.activeElement);
    const next = event.key === "ArrowDown" ? links[Math.min(index + 1, links.length - 1)] : links[index - 1] || searchInput;
    event.preventDefault();
    next?.focus();
  });

  const closeNotice = () => {
    if (!activeNotice) return;
    const { notice, trigger, line } = activeNotice;
    activeNotice = undefined;
    clearTimeout(accountPageTimer);
    accountPageTimer = undefined;
    accountPageKey = undefined;
    clearTimeout(accountSubmitTimer);
    accountSubmitTimer = undefined;
    authForm.inert = false;
    if (notice === languageNotice) {
      clearLanguageShortcutTimers();
    }
    if (languagePopup.open) languagePopup.close();
    if (accountPopup.open) accountPopup.close();
    notice.hidden = true;
    notice.classList.remove("is-typing");
    line.inert = false;
    if (notice === searchIsland) {
      searchForm.hidden = true;
      searchCopy.hidden = false;
      suggestions.hidden = true;
    }
    trigger.hidden = false;
    trigger.setAttribute("aria-expanded", "false");
  };
  const bindDialogClose = (dialog, ...triggers) => {
    const restoreTrigger = () => {
      const trigger = activeNotice?.trigger;
      if (!triggers.includes(trigger)) return;
      closeNotice();
      trigger.focus();
    };
    const dismiss = () => {
      dialog.close();
      restoreTrigger();
    };
    const closeFromInput = event => {
      event.preventDefault();
      dismiss();
    };
    dialog.querySelector('form[method="dialog"]').addEventListener("submit", closeFromInput);
    dialog.addEventListener("cancel", closeFromInput);
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dismiss();
    });
    return dismiss;
  };
  const dismissLanguages = bindDialogClose(languagePopup, languageTrigger);
  bindDialogClose(accountPopup, accountTrigger, profileTrigger);
  const openNotice = (notice, trigger, onFinish, { hold = 0 } = {}) => {
    if (activeNotice?.notice === notice) return;
    closeNotice();
    closeProfile();
    closeHoverOptions();
    setNavigationOpen(false);
    const line = notice.querySelector(".header-island-line");
    const run = { notice, trigger, line, slot: trigger.parentElement };
    activeNotice = run;
    trigger.hidden = true;
    trigger.setAttribute("aria-expanded", "true");
    notice.hidden = false;
    notice.focus({ preventScroll: true });
    const segmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter(document.documentElement.lang || "en") : null;
    let delay = 0;
    for (const label of line.querySelectorAll(":scope > :not(svg)")) {
      const text = label.matches(".notification-label") ? notificationCopy.textContent : label.textContent;
      const letters = Array.from(segmenter?.segment(text) ?? text).length;
      const duration = letters * 70;
      label.style.setProperty("--letters", letters);
      label.style.setProperty("--typing-time", `${duration}ms`);
      label.style.setProperty("--typing-delay", `${delay}ms`);
      delay += duration + 110;
    }
    line.inert = Boolean(line.querySelector("a, button"));
    notice.classList.add("is-typing");
    const animations = notice.getAnimations({ subtree: true }).map(animation => animation.finished);
    Promise.allSettled(animations).then(() => {
      const finish = () => {
        if (activeNotice !== run) return;
        notice.classList.remove("is-typing");
        line.inert = false;
        onFinish?.();
      };
      if (hold && animations.length && activeNotice === run) setTimeout(finish, hold);
      else finish();
    });
  };
  const openSearch = () => openNotice(searchIsland, searchTrigger, () => {
    searchCopy.hidden = true;
    searchForm.hidden = false;
    searchInput.focus({ preventScroll: true });
  });
  const openAccount = () => {
    accountStatus.textContent = "";
    openNotice(accountNotice, accountTrigger, () => showAccountPreview("login"));
  };
  const openSupport = () => openNotice(support, supportTrigger);
  const openTheme = () => openNotice(themeNotice, themeTrigger);
  themeNotice.addEventListener("click", event => {
    const choice = event.target.closest("[data-theme-choice]");
    if (!choice) return;
    state.theme = choice.dataset.themeChoice;
    document.documentElement.dataset.theme = state.theme;
    saveState();
    for (const button of themeNotice.querySelectorAll("[data-theme-choice]")) {
      button.setAttribute("aria-pressed", String(button === choice));
    }
    closeNotice();
    themeTrigger.focus();
  });
  const dismissNotifications = () => {
    closeNotice();
    notificationTrigger.focus();
  };
  const openNotifications = () => {
    if (activeNotice?.notice === notificationNotice) {
      dismissNotifications();
      return;
    }
    openNotice(notificationNotice, notificationTrigger);
  };
  const openLanguages = () => {
    if (languagePopup.open) return;
    clearLanguageShortcutTimers();
    languageStatus.textContent = "";
    openNotice(languageNotice, languageTrigger, () => {
      languagePopup.showModal();
      languagePopup.querySelector('[data-language][aria-pressed="true"]').focus();
    }, { hold: 400 });
  };
  searchTrigger.addEventListener("click", openSearch);
  supportTrigger.addEventListener("click", openSupport);
  accountTrigger.addEventListener("click", openAccount);
  languageTrigger.addEventListener("click", openLanguages);
  themeTrigger.addEventListener("click", openTheme);

  const authForm = accountPopup.querySelector("#island-auth-form");
  const accountModeGroup = accountPopup.querySelector(".account-modes");
  const accountModes = [...accountModeGroup.querySelectorAll("[data-account-mode]")];
  const accountPreview = accountPopup.querySelector(".account-preview");
  const accountLamp = accountPopup.querySelector("#island-lamp-switch");
  accountLamp.tabIndex = -1;
  const setAccountLamp = lit => {
    accountPreview.classList.toggle("lamp-dimmed", !lit);
    accountPreview.classList.toggle("lamp-pulled", lit);
  };
  let signingUp = false;
  const showAccountMode = mode => {
    signingUp = mode === "signup";
    accountLamp.hidden = signingUp;
    setAccountLamp(false);
    for (const button of accountModes) {
      button.setAttribute("aria-pressed", String(button.dataset.accountMode === mode));
    }
    authForm.innerHTML = `${demoAuthFields(signingUp, "island-", true)}<button type="submit" class="button button-primary">${signingUp ? "Create Account" : "Sign In"}</button><p role="status"></p>`;
    localizeSkillSwap(state.language);
  };
  const showAccountPreview = mode => {
    if (!accountPopup.open || (mode === "signup") !== signingUp) showAccountMode(mode);
    if (!accountPopup.open) accountPopup.show();
    accountModeGroup.focus({ preventScroll: true });
  };
  const chooseAccountMode = event => {
    const mode = event.target.closest("[data-account-mode]")?.dataset.accountMode;
    if (!mode || accountSubmitTimer !== undefined) return;
    showAccountPreview(mode);
    authForm.querySelector("input").focus();
  };
  accountNotice.addEventListener("click", chooseAccountMode);
  accountPopup.addEventListener("click", event => {
    const mode = event.target.closest("[data-account-mode]")?.dataset.accountMode;
    if (mode && accountSubmitTimer === undefined && (mode === "signup") !== signingUp) showAccountMode(mode);
  });
  accountPopup.querySelector("#account-email").addEventListener("click", () => authForm.elements.email.focus());
  const submitAccount = () => {
    if (accountSubmitTimer !== undefined || !authForm.reportValidity()) return false;
    if (!authForm.elements.name.value.trim()) {
      setStatus(authForm, "Enter a name for your demo profile.");
      authForm.elements.name.focus();
      return false;
    }
    clearTimeout(accountPageTimer);
    accountPageTimer = undefined;
    accountPageKey = undefined;
    authForm.inert = true;
    setAccountLamp(true);
    accountSubmitTimer = setTimeout(() => {
      accountSubmitTimer = undefined;
      authForm.inert = false;
      if (saveDemoSession(authForm, signingUp)) location.href = signingUp ? "dashboard.html" : "index.html";
      else setAccountLamp(false);
    }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 600);
    return true;
  };
  authForm.addEventListener("submit", event => {
    event.preventDefault();
    submitAccount();
  });
  bindLampSwitch(accountLamp, submitAccount);
  const chooseAccountPage = key => {
    if (accountSubmitTimer !== undefined) return;
    clearTimeout(accountPageTimer);
    if (accountPageKey === key) {
      accountPageTimer = undefined;
      accountPageKey = undefined;
      location.href = "signup.html";
      return;
    }
    accountPageKey = key;
    accountPageTimer = setTimeout(() => {
      accountPageTimer = undefined;
      accountPageKey = undefined;
      if (current === "login") document.querySelector("#auth-form input")?.focus();
      else location.href = "login.html";
    }, 350);
  };
  accountPopup.addEventListener("keydown", event => {
    const key = event.key.toLowerCase();
    if (key === "tab") {
      const fields = [...accountModes, ...authForm.querySelectorAll("input, button[type=submit]")];
      const controls = authForm.inert ? accountModes : fields;
      const index = controls.indexOf(document.activeElement);
      const next = event.shiftKey ? (index > 0 ? index - 1 : controls.length - 1) : (index + 1) % controls.length;
      event.preventDefault();
      controls[next].focus();
      return;
    }
    if ((key !== "enter" && key !== "l") || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.target.closest("input, select, textarea, [contenteditable]") ||
        (key === "enter" && event.target.closest("a, button, form"))) return;
    event.preventDefault();
    chooseAccountPage(key);
  });
  const performLogout = status => {
    if (!endDemoSession(status)) return false;
    closeNotice();
    closeProfile();
    location.replace("index.html");
    return true;
  };
  const closeProfile = () => {
    if (profileToolbar.hidden) return;
    profileToolbar.hidden = true;
    profileTrigger.setAttribute("aria-expanded", "false");
  };
  const openProfile = () => {
    if (!profileToolbar.hidden) return;
    closeNotice();
    closeHoverOptions();
    setNavigationOpen(false);
    const progress = state.signedIn ? state.progress : defaultState.progress;
    const stats = profileToolbar.querySelector(".profile-stats");
    if (stats) {
      const enrolled = getSkills().filter(skill => Object.hasOwn(progress, skill.id));
      const counts = [
        ["Lessons Completed", enrolled.reduce((sum, skill) => sum + progress[skill.id].length, 0)],
        ["Enrolled Skills", enrolled.length],
        ["Shared Skills", state.signedIn ? state.shared.length : 0],
      ];
      const scale = Math.max(1, ...counts.map(([, count]) => count));
      stats.innerHTML = counts.map(([label, count]) => `<li>
        <span class="profile-stat-track" aria-hidden="true"><span style="--stat-fill: ${count / scale * 100}%"></span></span>
        <strong>${count}</strong><span>${label}</span>
      </li>`).join("");
    }
    const suggestions = profileToolbar.querySelector(".profile-suggestions");
    const suggestedSkills = skills.filter(skill => !Object.hasOwn(progress, skill.id)).slice(0, 3);
    suggestions.hidden = suggestedSkills.length === 0;
    suggestions.querySelector("ul").innerHTML = suggestedSkills
      .map(skill => `<li><a href="${skillUrl(skill.id)}">${skillIcon(skill)}<span translate="no">${escapeHtml(skill.title)}</span></a></li>`)
      .join("");
    profileToolbar.hidden = false;
    profileTrigger.setAttribute("aria-expanded", "true");
    profileToolbar.focus({ preventScroll: true });
  };
  profileTrigger.addEventListener("click", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    if (event.detail <= 1) openProfile();
  });
  shell.querySelector("#profile-close").addEventListener("click", () => {
    closeProfile();
    profileTrigger.focus();
  });
  profileToolbar.querySelector(".profile-mentors").addEventListener("click", event => {
    const button = event.target.closest("[data-follow-mentor]");
    if (!button) return;
    const id = button.dataset.followMentor;
    const previous = state.mentorFollows;
    const followed = followedMentors();
    const next = !followed.includes(id);
    state.mentorFollows = {
      ...previous,
      [mentorAccount]: next ? [...followed, id] : followed.filter(mentor => mentor !== id),
    };
    if (!saveState()) {
      state.mentorFollows = previous;
      profileStatus.textContent = "Could not save this follow preference.";
      return;
    }
    profileStatus.textContent = "";
    button.setAttribute("aria-pressed", String(next));
    button.textContent = next ? "Following" : "Follow";
  });
  shell.querySelector("#profile-logout")?.addEventListener("click", () => performLogout(profileStatus));
  shell.querySelector("#island-logout")?.addEventListener("click", () => performLogout(accountStatus));
  document.querySelector("#logout")?.addEventListener("click", () => performLogout(document.querySelector("#logout-status")));

  const hoverOptions = document.createElement("aside");
  hoverOptions.className = "hover-options";
  hoverOptions.hidden = true;
  hoverOptions.setAttribute("aria-label", "More options");
  hoverOptions.innerHTML = '<strong>More options</strong><div></div>';
  document.body.append(hoverOptions);
  let hoverTimer;
  let hoveredTarget;
  const closeHoverOptions = () => {
    clearTimeout(hoverTimer);
    hoveredTarget = undefined;
    hoverOptions.hidden = true;
  };
  const hoverActions = new Map([
    [toggle, () => setNavigationOpen(true)], [searchTrigger, openSearch], [accountTrigger, openAccount],
    [supportTrigger, openSupport], [languageTrigger, openLanguages], [themeTrigger, openTheme], [notificationTrigger, openNotifications],
    [profileTrigger, openProfile],
  ]);
  const optionSelector = "a[href], button:not(:disabled), summary";
  const hoverTarget = element => {
    if (!element?.closest || element.closest(".hover-options, dialog, .header-island, .profile-toolbar, form, input, textarea, select, [contenteditable]")) return null;
    return element.closest(".home-card, .home-metric, .course-card, .discovery-card, .screen-card") || element.closest(optionSelector);
  };
  const showHoverOptions = target => {
    const group = target.matches(".home-metric") ? null : target.closest("nav, .tab-bar");
    const elements = target.matches(optionSelector)
      ? [target, ...(group?.querySelectorAll(optionSelector) || [])]
      : [...target.querySelectorAll(optionSelector)];
    const entries = [...new Set(elements)].filter(element => element.getClientRects().length).slice(0, 5);
    if (!entries.length) return;
    const list = hoverOptions.querySelector("div");
    list.replaceChildren();
    for (const entry of entries) {
      const action = document.createElement(entry.matches("a") ? "a" : "button");
      action.textContent = entry.getAttribute("aria-label") || entry.textContent.trim().replace(/\s+/g, " ");
      if (entry.matches("a")) {
        action.href = entry.href;
        action.target = entry.target;
        action.rel = entry.rel;
      } else {
        action.type = "button";
        action.addEventListener("click", () => { closeHoverOptions(); entry.click(); });
      }
      list.append(action);
    }
    hoverOptions.hidden = false;
    const targetBox = target.getBoundingClientRect();
    const optionsBox = hoverOptions.getBoundingClientRect();
    const top = targetBox.bottom + optionsBox.height + 8 <= innerHeight ? targetBox.bottom + 6 : targetBox.top - optionsBox.height - 6;
    hoverOptions.style.left = `${Math.max(8, Math.min(targetBox.left, innerWidth - optionsBox.width - 8))}px`;
    hoverOptions.style.top = `${Math.max(8, Math.min(top, innerHeight - optionsBox.height - 8))}px`;
  };
  document.addEventListener("pointerover", event => {
    if (event.pointerType !== "mouse" || event.buttons) return;
    const target = hoverTarget(event.target);
    if (!target || target === hoveredTarget) return;
    clearTimeout(hoverTimer);
    hoveredTarget = target;
    hoverTimer = setTimeout(() => {
      if (target.isConnected) {
        const open = hoverActions.get(target);
        if (open) open();
        else showHoverOptions(target);
      }
    }, 3000);
  });
  document.addEventListener("pointerout", event => {
    if (event.pointerType !== "mouse" || !hoveredTarget || hoverTarget(event.relatedTarget) === hoveredTarget) return;
    clearTimeout(hoverTimer);
    hoveredTarget = undefined;
  });
  document.addEventListener("click", event => {
    if (!hoverOptions.contains(event.target)) closeHoverOptions();
  });
  window.addEventListener("blur", closeHoverOptions);
  window.addEventListener("resize", closeHoverOptions);

  const homeMenuHash = "#open-navigation";
  const isHome = () => current === "index" && !location.search && (!location.hash || location.hash === homeMenuHash);
  const openHomeOptions = () => {
    if (!isHome()) {
      location.href = `index.html${homeMenuHash}`;
      return;
    }
    closeHoverOptions();
    panel.querySelector(".more-options").open = true;
    setNavigationOpen(true);
  };
  const handleHomeKey = () => {
    if (!isHome()) {
      location.href = "index.html";
      return;
    }
    if (!hoverOptions.hidden || toggle.getAttribute("aria-expanded") === "true") {
      closeHoverOptions();
      panel.querySelector(".more-options").open = false;
      setNavigationOpen(false);
      toggle.focus();
      return;
    }
    if (activeNotice || !profileToolbar.hidden) return;
    selectLanguage("hi");
  };
  const returnFromPage = () => {
    if (isHome()) return false;
    const navigation = window.navigation;
    const previous = navigation
      ? navigation.entries().find(entry => entry.index === navigation.currentEntry?.index - 1)?.url
      : document.referrer;
    if (previous && history.length > 1 && new URL(".", previous).href === new URL(".", location.href).href) history.back();
    else location.href = "index.html";
    return true;
  };
  document.addEventListener("keydown", event => {
      if (event.defaultPrevented || event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
      const key = event.key.toLowerCase();
      if (activeNotice?.notice === themeNotice && !event.shiftKey && (key === "d" || key === "l") &&
          !event.target.closest("input, textarea, select, [contenteditable]")) {
        event.preventDefault();
        themeNotice.querySelector(`[aria-keyshortcuts="${key.toUpperCase()}"]`).click();
        return;
      }
      if (key === "escape") {
        for (const timer of homeCardTimers.values()) clearTimeout(timer);
        homeCardTimers.clear();
        clearLanguageShortcutTimers();
        const hoverWasOpen = !hoverOptions.hidden;
        closeHoverOptions();
        const detail = event.target.closest("details[open]") || content.querySelector("details[open]");
        if (hoverWasOpen) {
          event.preventDefault();
        } else if (languagePopup.open) {
          event.preventDefault();
          dismissLanguages();
        } else if (activeNotice) {
          event.preventDefault();
          const { trigger } = activeNotice;
          closeNotice();
          trigger.focus();
        } else if (!profileToolbar.hidden) {
          event.preventDefault();
          closeProfile();
          profileTrigger.focus();
        } else if (detail) {
          event.preventDefault();
          detail.open = false;
          detail.querySelector("summary")?.focus();
        } else if (!panel.hidden) {
          event.preventDefault();
          setNavigationOpen(false);
          toggle.focus();
        } else if (pageTabHistory.length) {
          event.preventDefault();
          pageTabHistory.pop()();
        } else if (returnFromPage()) event.preventDefault();
        return;
      }
      if (languagePopup.open) {
        if (key === "e") {
          event.preventDefault();
          selectLanguage("en");
        } else if (!event.shiftKey && key === "h") {
          event.preventDefault();
          selectLanguage("hi");
        } else if (!event.shiftKey && key === "k") {
          event.preventDefault();
          selectLanguage("kn");
        } else if (!event.shiftKey && key === "t") {
          event.preventDefault();
          if (languageShortcutTimers.has("t")) {
            clearTimeout(languageShortcutTimers.get("t"));
            languageShortcutTimers.delete("t");
            selectLanguage("ta");
          } else {
            const timer = setTimeout(() => {
              languageShortcutTimers.delete("t");
              selectLanguage("te");
            }, 350);
            languageShortcutTimers.set("t", timer);
          }
        }
        return;
      }
      if (event.target.closest("input, textarea, select, [contenteditable]")) return;
      if (key === "p") {
        event.preventDefault();
        openProfile();
        return;
      }
      if (key === "e" && event.shiftKey) {
        event.preventDefault();
        selectLanguage("en");
        return;
      }
      if (!event.shiftKey && key === "e" && state.language !== "en") {
        event.preventDefault();
        selectLanguage("en");
        return;
      }
      if (!event.shiftKey && key === "e") {
        event.preventDefault();
        handleRepeatedShortcut("e", () => {
          const exchangeLink = current === "index" ? content.querySelector('.home-metric[aria-keyshortcuts="E"]') : null;
          location.href = exchangeLink?.getAttribute("href") ?? "exchanges.html";
        });
        return;
      }
      if (!event.shiftKey && key === "t") {
        event.preventDefault();
        openTheme();
        return;
      }
      if (event.shiftKey && key === "t") {
        event.preventDefault();
        handleRepeatedShortcut("t", () => selectLanguage("te"));
        return;
      }
      if (!event.shiftKey && key === "k") {
        event.preventDefault();
        handleRepeatedShortcut("k", () => selectLanguage("kn"));
        return;
      }
      if (!event.shiftKey && key === "h") {
        event.preventDefault();
        handleRepeatedShortcut("h", handleHomeKey, openHomeOptions);
        return;
      }
      if (key === "s" && event.shiftKey && current === "index") {
        const offeredSkills = content.querySelector('.home-metric[aria-keyshortcuts="Shift+S"]');
        if (offeredSkills) {
          event.preventDefault();
          location.href = offeredSkills.getAttribute("href");
        }
        return;
      }
      if (key === "/" || key === "s") {
        event.preventDefault();
        openSearch();
        return;
      }
      if (event.shiftKey) return;
      if (key === "i") {
        event.preventDefault();
        location.href = "overview.html";
        return;
      }
      if (key === "c") {
        event.preventDefault();
        openSupport();
        return;
      }
      if (key === "n") {
        event.preventDefault();
        openNotifications();
        return;
      }
      if (key === "l") {
        event.preventDefault();
        if (accountPopup.open || (current === "login" && !activeNotice)) chooseAccountPage(key);
        else openAccount();
        return;
      }
      const cardDestinations = homeCardKeys[key];
      if (cardDestinations) {
        event.preventDefault();
        if (homeCardTimers.has(key)) {
          clearTimeout(homeCardTimers.get(key));
          homeCardTimers.delete(key);
          location.href = cardDestinations[1];
        } else {
          homeCardTimers.set(key, setTimeout(() => {
            homeCardTimers.delete(key);
            location.href = cardDestinations[0];
          }, 300));
        }
        return;
      }
      const homeLink = current === "index" && /^[a-z]$/.test(key)
        ? content.querySelector(`.home-metric[aria-keyshortcuts="${key.toUpperCase()}"]`)
        : null;
      const destination = homeLink?.getAttribute("href") ?? {
        a: "activity.html", e: "exchanges.html",
        m: "index.html?tab=my-skills", o: "index.html",
        y: "index.html#recent-skills",
      }[key];
      if (destination) {
        event.preventDefault();
        location.href = destination;
      }
  });
  const arrivedWithMenu = isHome() && location.hash === homeMenuHash;
  if (arrivedWithMenu) {
    const homeUrl = new URL(location.href);
    homeUrl.hash = "";
    history.replaceState(history.state, "", homeUrl);
    panel.querySelector(".more-options").open = true;
  }
  if (arrivedWithMenu || current === "dashboard") setNavigationOpen(true, arrivedWithMenu);
}

function saveLearningUpdate(changes, title, detail) {
  const previousState = state;
  const entry = { id: `activity-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, title, detail, timestamp: new Date().toISOString() };
  state = { ...state, ...changes, activity: [entry, ...(state.activity || [])].slice(0, 30) };
  if (!saveState()) {
    state = previousState;
    return false;
  }
  updateNotificationBadge();
  return true;
}

function activityTime(timestamp) {
  return new Date(timestamp).toLocaleString(document.documentElement.lang || "en", { dateStyle: "medium", timeStyle: "short" });
}

function sessionNotifications() {
  if (!state.signedIn) return [];
  const recorded = (state.activity || []).map(entry => [entry.id, entry.title, entry.detail, activityTime(entry.timestamp)]);
  return [...recorded, ...inbox.notifications];
}

function recentActivityMarkup() {
  const activity = state.signedIn ? (state.activity || []).slice(0, 4) : [];
  if (!activity.length) return "<p>No recent activity.</p>";
  return `<ul class="record-list activity-feed">${activity.map(entry => `<li>
    <strong>${escapeHtml(entry.title)}</strong><span translate="no">${escapeHtml(entry.detail)}</span>
    <time datetime="${escapeHtml(entry.timestamp)}">${escapeHtml(activityTime(entry.timestamp))}</time>
  </li>`).join("")}</ul>`;
}

function updateNotificationBadge() {
  const link = document.querySelector(".header-notifications");
  const badge = link.querySelector(".header-unread");
  const count = sessionNotifications().filter(([id]) => !state.read.includes(id)).length;
  badge.textContent = count;
  link.setAttribute("aria-label", `Notifications, ${count} unread`);
}

const iconPaths = {
  theme: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" stroke="none"/>',
  google: '<path stroke="#4285f4" stroke-width="3.5" stroke-linecap="butt" d="M19.4 17.7A8.5 8.5 0 0 0 20.5 12H12"/><path stroke="#34a853" stroke-width="3.5" stroke-linecap="butt" d="M19.4 17.7A8.5 8.5 0 0 1 4.5 16"/><path stroke="#fbbc05" stroke-width="3.5" stroke-linecap="butt" d="M4.5 16a8.5 8.5 0 0 1 0-8"/><path stroke="#ea4335" stroke-width="3.5" stroke-linecap="butt" d="M4.5 8a8.5 8.5 0 0 1 13.2-2.5"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
  tiktok: '<path stroke="#25f4ee" stroke-width="3" d="M13.4 4.2v12.1a3.3 3.3 0 1 1-3.5-3.3m3.5-8.8a5.5 5.5 0 0 0 5.8 5"/><path stroke="#fe2c55" stroke-width="3" d="M15 3.2v12.1a3.3 3.3 0 1 1-3.5-3.3M15 3.2a5.5 5.5 0 0 0 5.8 5"/><path stroke="#fff" stroke-width="2.5" d="M14.2 3.7v12.1a3.3 3.3 0 1 1-3.5-3.3m3.5-8.8a5.5 5.5 0 0 0 5.8 5"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5a13 13 0 0 1 0 17 13 13 0 0 1 0-17Z"/>',
  help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9a2.5 2.5 0 1 1 4.1 2c-1.2.9-1.6 1.3-1.6 2.5m0 3h.01"/>',
  facebook: '<path fill="currentColor" stroke="none" d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2H8.2v3h2.7v8z"/>',
  whatsapp: '<path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.5L4 20.4l1.1-3.8a8.5 8.5 0 1 1 15.4-4.8Z"/><path fill="currentColor" stroke="none" d="M9 7.7c-.4 0-1.1.7-1.1 1.7 0 2.7 3.5 5.9 6.2 6.2 1 .1 1.9-.6 1.9-1.4l-2.2-1.1-.9 1c-1.4-.6-2.5-1.6-3.1-3l.8-.9L9.5 8z"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".8" fill="currentColor" stroke="none"/>',
  linkedin: '<path d="M5 9v10m4 0V9m0 5a4 4 0 0 1 8 0v5"/><circle cx="5" cy="5" r="1" fill="currentColor" stroke="none"/>',
  youtube: '<rect x="3" y="5.5" width="18" height="13" rx="3.4"/><path fill="currentColor" stroke="none" d="m10 8.5 6 3.5-6 3.5z"/>',
  telegram: '<path d="m3 11 18-7-3.3 16-5.5-4-3 2v-5l8-6m-8 6-6.2-2Z"/>',
  discord: '<path d="M8 6 5 7c-1.4 2.4-2.2 5-2.2 8.8 1.6 1.3 3.1 2 5 2.5l1-2m7.2-10.3 3 1c1.4 2.4 2.2 5 2.2 8.8-1.6 1.3-3.1 2-5 2.5l-1-2M8 7.5a12 12 0 0 1 8 0M7.5 16c2.8 1.2 6.2 1.2 9 0"/><circle cx="8.7" cy="12.5" r="1" fill="currentColor" stroke="none"/><circle cx="15.3" cy="12.5" r="1" fill="currentColor" stroke="none"/>',
  reddit: '<path d="m12 9 1.5-5 4 .9M6 12a2 2 0 1 0-2.3 3.2m14.3-3.2a2 2 0 1 1 2.3 3.2M9 16.5a4.8 4.8 0 0 0 6 0"/><ellipse cx="12" cy="14.5" rx="7.6" ry="4.7"/><circle cx="19" cy="5" r="1.4"/><path d="M8.7 13.5h.1m6.4 0h.1"/>',
  x: '<path d="M4 4h4.4L20 20h-4.4L4 4Zm0 16 7-8m2-2 6-6"/>',
  threads: '<path d="M18.7 8.7C17.9 5.5 15.8 4 12 4 7.2 4 5 7.1 5 12s2.4 8 7 8c4.3 0 6.5-2.1 6.5-4.8 0-2.4-2.4-4-5.6-4-2.6 0-4.4.9-4.4 2.6 0 1.5 1.2 2.2 2.6 2.2 2.5 0 3.9-1.8 3.9-4.6 0-2.5-1.1-3.8-3.2-3.8-1.2 0-2.1.5-2.7 1.4"/>',
  account: '<path d="M13 4h6v16h-6M4 12h11m-4-4 4 4-4 4"/>',
  home: '<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',
  code: '<path d="m8 6-5 6 5 6m8-12 5 6-5 6m-3-14-2 16"/>',
  discover: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
  trades: '<path d="M4 8h15l-4-4M20 16H5l4 4"/>',
  exchangeArrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  message: '<path d="M20 11.5a8 8 0 0 1-8 8 8.4 8.4 0 0 1-3-.6L4 20l1.1-4.6a8 8 0 1 1 14.9-3.9Z"/>',
  bookmark: '<path d="M6 4h12v16l-6-4-6 4z"/>',
  wallet: '<path d="M3 6h17v13H3z"/><path d="M20 10h-6v5h6m-3-2.5h.1"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
  category: '<path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z"/>',
  users: '<circle cx="10" cy="7" r="3"/><path d="M4 20v-3a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v3m2-15a3 3 0 0 1 0 6m1 2a4 4 0 0 1 2 4v3"/>',
  star: '<path d="m12 3 2.6 5.3 5.9.9-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.9z"/>',
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 5-3 6-3 8h18c0-2-3-3-3-8Zm-8 11a2 2 0 0 0 4 0"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  activity: '<path d="M3 12h4l3-6 4 12 3-6h4"/>',
  progress: '<circle cx="12" cy="12" r="8" stroke-dasharray="38 13"/><path d="M12 7v5l3 2"/>',
};

function icon(name) {
  return `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${iconPaths[name]}</svg>`;
}

function heading(title, description, extra = "") {
  return `<header class="page-heading ${extra}"><h1>${title}</h1><p>${description}</p></header>`;
}

function pageBody(markup) {
  content.innerHTML = `<div class="container page-body">${markup}</div>`;
}

function skillUrl(id) {
  return `skill.html?id=${encodeURIComponent(id)}`;
}

function skillIcon(skill) {
  return `<span class="skill-icon icon-${skill.color}" aria-hidden="true">${escapeHtml(skill.icon)}</span>`;
}

function skillVisual(skill) {
  return skill.thumbnail
    ? `<img class="skill-thumbnail" src="${escapeHtml(skill.thumbnail)}" width="96" height="72" alt="">`
    : skillIcon(skill);
}

async function readPreviewImage(file) {
  if (!file?.size) return "";
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 5_000_000) {
    throw new Error("Choose a JPG, PNG, or WebP image smaller than 5 MB.");
  }
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, 400 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/webp", .8);
  } catch {
    throw new Error("This image could not be opened. Try a different image.");
  } finally {
    URL.revokeObjectURL(url);
  }
}

function getSkills() {
  return state.signedIn ? [...skills, ...state.shared] : skills;
}

function filterOptions(options) {
  return options.map(option => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`).join("");
}

function renderExplore() {
  const offered = query.get("view") === "offered";
  let typingRun = 0;
  pageBody(`
    ${heading(offered ? "Search Skills" : "Explore Skills", offered ? "Browse and search skills currently offered." : "Discover skills to learn or share. Search by topic or browse by category.", offered ? "offered-heading" : "")}
    <form class="filter-bar" id="skill-search">
      <label>Category<select name="category">${filterOptions(["All categories", ...categories])}</select></label>
    </form>
    <p class="results-count" id="result-count" role="status"></p>
    <div class="screen-grid discovery-grid" id="skill-results"></div>`);
  const form = document.querySelector("#skill-search");
  const words = (query.get("topic") || "").trim().toLowerCase().split(/\s+/);
  if (categories.includes(query.get("category"))) form.elements.category.value = query.get("category");
  const update = () => {
    const category = form.elements.category.value;
    const directory = offered && state.signedIn ? [...state.shared, ...skills] : getSkills();
    const visible = directory.filter(skill =>
      (category === "All categories" || category === skill.category) &&
      words.every(word => `${skill.title} ${skill.category} ${skill.description}`.toLowerCase().includes(word)));
    document.querySelector("#result-count").textContent = `${visible.length} ${visible.length === 1 ? "skill" : "skills"}`;
    const results = document.querySelector("#skill-results");
    const card = skill => `
      <article class="screen-card discovery-card">
        <div class="discovery-portrait">${discoveryPortrait(skill)}</div>
        <p class="skill-category">${escapeHtml(skill.category)}</p>
        <h2 class="typing-name"><span class="typing-name-text">${escapeHtml(skill.title)}</span></h2>
        <p>${escapeHtml(skill.description)}</p>
        <a class="button button-outline" href="${skillUrl(skill.id)}">Learn More</a>
      </article>`;
    typingRun += 1;
    const activeTypingRun = typingRun;
    if (offered && visible.length) {
      results.className = "offered-marquee";
      results.innerHTML = `<div class="offered-marquee-track">${[...visible, ...visible].map(card).join("")}</div>`;
      const nameElements = [...results.querySelectorAll(".typing-name-text")].slice(0, visible.length);
      nameElements.forEach(element => { element.textContent = ""; });
      const typeNextName = async () => {
        for (let index = 0; index < nameElements.length; index += 1) {
          if (activeTypingRun !== typingRun) return;
          const name = visible[index].title;
          nameElements[index].classList.add("is-typing");
          for (let character = 1; character <= name.length; character += 1) {
            if (activeTypingRun !== typingRun) return;
            nameElements[index].textContent = name.slice(0, character);
            await new Promise(resolve => setTimeout(resolve, 48));
          }
          nameElements[index].classList.remove("is-typing");
          await new Promise(resolve => setTimeout(resolve, 650));
        }
        await new Promise(resolve => setTimeout(resolve, 900));
        if (activeTypingRun === typingRun) {
          nameElements.forEach(element => {
            element.textContent = "";
            element.classList.remove("is-typing");
          });
          void typeNextName();
        }
      };
      void typeNextName();
    } else {
      results.className = "screen-grid discovery-grid";
      results.innerHTML = visible.map(card).join("") || '<p class="empty-state">No matching skills. Try another topic or category.</p>';
    }
  };
  form.addEventListener("submit", event => { event.preventDefault(); update(); });
  form.addEventListener("input", update);
  update();
}

const referencePortraits = {
  react: [350, 272], python: [493, 272], "ui-ux": [633, 272], data: [778, 272],
  web: [350, 452], marketing: [493, 452], guitar: [633, 452], spanish: [778, 452],
  cybersecurity: [350, 272], cloud: [493, 272], ai: [633, 272], devops: [778, 272],
  fullstack: [350, 452], mobile: [493, 452], blockchain: [633, 452], dataanalytics: [778, 452],
  qa: [350, 272], ethicalhacking: [493, 272],
};

function discoveryPortrait(skill) {
  const center = referencePortraits[skill.id];
  if (!center) return skillVisual(skill);
  const [x, y] = center;
  const crop = 80;
  const positionX = (x - crop / 2) / (990 - crop) * 100;
  const positionY = (y - crop / 2) / (654 - crop) * 100;
  return `<span class="reference-portrait" aria-hidden="true" style="background-position: ${positionX}% ${positionY}%"></span>`;
}

function renderCourses() {
  const mine = query.get("list") === "mine";
  pageBody(`
    ${mine
      ? heading("My Courses", "Review the learning paths you started.", "course-banner")
      : heading("Popular Learning Paths", "Explore curated courses and pick a level that suits you.", "course-banner")}
    <div class="filter-bar"><label>Course level<select id="course-level">${filterOptions(["All Courses", "Beginner", "Intermediate", "Advanced"])}</select></label></div>
    <div class="screen-grid course-grid" id="course-list"></div>`);
  const level = document.querySelector("#course-level");
  const update = () => {
    const visible = courses.filter(course =>
      (!mine || (state.signedIn && Object.hasOwn(state.progress, course.id))) &&
      (level.value === "All Courses" || course.level === level.value));
    document.querySelector("#course-list").innerHTML = visible.map(course => {
      const skill = skills.find(item => item.id === course.id);
      return `<article class="screen-card course-card">
        <div class="course-art icon-${skill.color}">${skillIcon(skill)}</div>
        <p class="metadata">${course.level} · ${course.duration} · ${skill.lessons.length} lessons</p>
        <h2>${course.title}</h2><p>${skill.description}</p>
        <a class="button button-primary" href="${skillUrl(skill.id)}">${state.signedIn && Object.hasOwn(state.progress, skill.id) ? "Continue Learning" : "View Course"}</a>
      </article>`;
    }).join("") || '<p class="empty-state">No courses match this view. <a href="courses.html">Browse all courses</a>.</p>';
  };
  level.addEventListener("change", update);
  update();
}

function setStatus(form, message) {
  form.querySelector("[role=status]").textContent = message;
}

function persistedMessage(message) {
  return saveState() ? message : "This browser could not save changes. They apply only while this page stays open.";
}

function renderSkill(section = "overview") {
  const id = query.get("id") || "react";
  const skill = getSkills().find(item => item.id === id);
  if (!skill) {
    pageBody(`${heading("Skill unavailable", "Browse the skills directory to find another topic.")}
      ${pageLink("explore", "Back to Explore", "button button-primary")}`);
    return;
  }
  const course = courses.find(item => item.id === id);
  const bookmarked = state.signedIn && state.bookmarks.includes(id);
  const enrolled = state.signedIn && Object.hasOwn(state.progress, id);
  const completed = enrolled ? state.progress[id] : [];
  const panes = {
    overview: `<h2>About This Skill</h2><p>${escapeHtml(skill.description)}</p>
      <h3>What You'll Learn</h3><ul>${skill.lessons.map(lesson => `<li>${escapeHtml(lesson)}</li>`).join("")}</ul>
      ${course ? `<h3>Learn With a Partner</h3>
        <p>Pick a lesson you want to practice and a skill you can teach in return. Use the Exchanges page to explore what you can offer and find suggested skills.</p>
        <a href="exchanges.html">Explore Skill Exchanges</a>` : ""}`,
    curriculum: `<h2>Curriculum</h2>
      ${enrolled ? "<p>Mark each topic complete as you finish it.</p>" : "<p>Start learning to track your progress.</p>"}
      <div class="lesson-list">${skill.lessons.map((lesson, index) => `<label><input type="checkbox" data-lesson="${index}" ${completed.includes(index) ? "checked" : ""} ${enrolled ? "" : "disabled"}>${escapeHtml(lesson)}</label>`).join("")}</div>`,
    reviews: "<h2>Reviews</h2><p>There are no reviews for this preview skill yet.</p>",
  };
  pageBody(`
    ${pageLink("explore", "Back to Explore", "back-link")}
    <div class="detail-header">
      ${skillVisual(skill)}
      <div>${heading(`<span translate="no">${escapeHtml(skill.title)}</span>`, `<span translate="no">${escapeHtml(skill.description)}</span>`)}
        <p class="metadata">${escapeHtml(skill.category)}${course ? ` · ${course.level} · ${course.duration}` : ""}</p>
        <div class="actions">
          <button class="button button-primary" type="button" id="start-skill">${enrolled ? "Continue Learning" : "Start Learning"}</button>
          <button class="button button-outline" type="button" id="bookmark-skill" aria-pressed="${bookmarked}">${bookmarked ? "Bookmarked" : "Bookmark"}</button>
          <button class="button button-outline" type="button" id="share-skill">Copy Link</button>
        </div>
        <p id="skill-status" role="status"></p>
      </div>
    </div>
    <article class="screen-card tab-card">
      <div class="tab-bar" aria-label="Skill information">${tabButtons(["overview", "curriculum", "reviews"], section)}</div>
      <div class="tab-content">${panes[section]}</div>
    </article>`);
  bindTabs(renderSkill);
  document.querySelector("#bookmark-skill").addEventListener("click", event => {
    if (!state.signedIn) {
      location.href = "login.html";
      return;
    }
    const selected = !state.bookmarks.includes(id);
    state.bookmarks = selected ? [...state.bookmarks, id] : state.bookmarks.filter(item => item !== id);
    event.currentTarget.textContent = selected ? "Bookmarked" : "Bookmark";
    event.currentTarget.setAttribute("aria-pressed", String(selected));
    document.querySelector("#skill-status").textContent = persistedMessage(selected ? "Bookmark saved." : "Bookmark removed.");
  });
  document.querySelector("#start-skill").addEventListener("click", () => {
    if (!state.signedIn) {
      location.href = "login.html";
      return;
    }
    const saved = enrolled || saveLearningUpdate({ progress: { ...state.progress, [id]: [] } }, "Skill added", skill.title);
    if (!saved) {
      document.querySelector("#skill-status").textContent = "This browser could not save your progress.";
      return;
    }
    const message = enrolled ? "" : "Skill added to your dashboard.";
    selectPageTab(renderSkill, "curriculum");
    document.querySelector("#skill-status").textContent = message;
  });
  document.querySelector("#share-skill").addEventListener("click", async () => {
    const status = document.querySelector("#skill-status");
    try {
      await navigator.clipboard.writeText(location.href);
      status.textContent = "Link copied.";
    } catch {
      status.textContent = "Copy the address from your browser to share this skill.";
    }
  });
  document.querySelectorAll("[data-lesson]").forEach(input => input.addEventListener("change", () => {
    const index = Number(input.dataset.lesson);
    const progress = state.progress[id];
    const next = input.checked ? [...progress, index] : progress.filter(item => item !== index);
    const saved = saveLearningUpdate(
      { progress: { ...state.progress, [id]: next } },
      input.checked ? "Lesson completed" : "Lesson reopened",
      `${skill.title} · ${skill.lessons[index]}`,
    );
    if (!saved) input.checked = !input.checked;
    document.querySelector("#skill-status").textContent = saved ? "Progress updated." : "This browser could not save your progress.";
  }));
}

function workspace(markup) {
  pageBody(`<div class="workspace-content">${markup}</div>`);
}

function statCards(items) {
  return `<div class="stat-grid">${items.map(([value, label]) => `<div class="stat-card"><strong>${value}</strong><span>${label}</span></div>`).join("")}</div>`;
}

function homeMessage(...quotes) {
  return `<span class="home-message">
    ${quotes.map((lines, index) => `<span class="home-message-text" aria-hidden="${index !== 0}">${lines.map(line => `<span>${escapeHtml(line)}</span>`).join("<br>")}</span>`).join("")}
    <span class="home-message-animation" aria-hidden="true" translate="no"></span>
  </span>`;
}

function animateHomeMessages(sequential) {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const messages = [...content.querySelectorAll(".home-message")];
  if (!messages.length) return;
  const groups = sequential ? [messages] : messages.map(message => [message]);

  groups.forEach(group => {
    let messageIndex = 0;
    let quoteIndex = 0;

    function typeMessage() {
      const message = group[messageIndex];
      if (!message.isConnected) return;
      if (!motion.matches) {
        message.classList.remove("is-typing");
        motion.addEventListener("change", typeMessage, { once: true });
        return;
      }

      const quotes = [...message.querySelectorAll(".home-message-text")];
      const output = message.querySelector(".home-message-animation");
      quotes.forEach((quote, index) => quote.setAttribute("aria-hidden", index !== quoteIndex));
      const lines = quotes[quoteIndex].querySelectorAll(":scope > span");
      const text = [...lines].map(line => line.textContent).join("\n");
      const segmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter(document.documentElement.lang) : null;
      const letters = segmenter ? [...segmenter.segment(text)].map(({ segment }) => segment) : Array.from(text);
      let next = 0;
      output.textContent = "";
      message.classList.add("is-typing");

      function typeLetter() {
        if (!message.isConnected) return;
        if (!motion.matches) {
          typeMessage();
          return;
        }
        output.textContent += letters[next];
        next += 1;
        if (next < letters.length) {
          setTimeout(typeLetter, 42);
        } else {
          setTimeout(() => {
            quoteIndex = (quoteIndex + 1) % quotes.length;
            if (quoteIndex === 0 && group.length > 1) {
              message.classList.remove("is-typing");
              messageIndex = (messageIndex + 1) % group.length;
            }
            typeMessage();
          }, 1800);
        }
      }

      setTimeout(typeLetter, 250);
    }

    // Let the initial locale pass finish before reading the text to animate.
    setTimeout(typeMessage, 0);
  });
}

function renderAccountDemo() {
  document.body.classList.add("account-demo-page");
  document.title = "Account Dashboard | SkillSwap";
  const profile = state.signedIn ? state.profile : exampleProfile;
  const locale = Object.hasOwn(skillSwapLanguages, state.language) ? state.language : "en";
  const number = new Intl.NumberFormat(locale);
  const profileLink = state.signedIn ? "profile.html" : "login.html";
  let seed = Array.from(profile.email.toLowerCase()).reduce((hash, letter) => Math.imul(hash ^ letter.codePointAt(0), 16777619), 2166136261);
  const roll = (min, max) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return min + Math.floor(seed / 2 ** 32 * (max - min + 1));
  };
  const availableSkills = ["web", "ui-ux", "marketing", "python", "guitar", "data"].map(id => skills.find(skill => skill.id === id));
  const activeCount = roll(3, 5);
  const start = roll(0, availableSkills.length - 1);
  const sampleSkills = Array.from({ length: activeCount }, (_, index) => availableSkills[(start + index) % availableSkills.length]);
  const stats = [
    [activeCount, "Active Skills", roll(1, 2), "trades"],
    [roll(180, 1400), "Total Referrals", roll(12, 95), "users"],
    [roll(18, 45), "Offered Skills", roll(2, 7), "star"],
  ];
  const matches = [["Kavya Rao", "KR", "ui-ux"], ["Arjun Mehta", "AM", "web"], ["Meera Joseph", "MJ", "marketing"]];
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const monthLength = new Date(year, month + 1, 0).getDate();
  const monthLabel = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(now);
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "narrow" });
  const dateLabel = new Intl.DateTimeFormat(locale, { dateStyle: "long" });
  const exchangeDays = [2, 7, 12, 18, 23].map(day => day + roll(0, 2));
  const avatar = profile.photo ? `<img src="${escapeHtml(profile.photo)}" alt="">` : icon("users");
  const panelHeading = label => `<h2>${homeMessage([label])}</h2>`;

  content.innerHTML = `<div class="container account-demo">
    <header class="account-demo-bar">
      <a href="index.html" class="account-demo-brand" aria-label="SkillSwap home"><img src="assets/skillswap-logo.jpeg" alt="" width="40" height="40">SkillSwap</a>
      <div class="account-demo-tools"><a href="index.html" class="demo-control">Home</a>
        <button type="button" class="demo-control" id="demo-options-trigger" aria-controls="demo-more-options" aria-expanded="false">${icon("category")}<span>More options</span></button></div>
    </header>
    <section class="account-demo-welcome" aria-labelledby="account-demo-title">
      <div><h1 id="account-demo-title"><span>Welcome back,</span> <span translate="no">${escapeHtml(profile.name)}</span></h1>
        <p>Share skills and keep up with your exchanges.</p></div>
      <a class="account-demo-identity" href="${profileLink}"><span class="demo-avatar" aria-hidden="true">${avatar}</span>
        <span><small>Account ID</small><strong translate="no">${escapeHtml(profile.email)}</strong></span></a>
    </section>
    <div class="account-demo-summary"><span class="account-demo-caption">Demo data</span></div>
    <dl class="account-demo-stats">${stats.map(([value, label, change, symbol]) => `
      <div class="demo-panel demo-stat"><span class="demo-stat-icon">${icon(symbol)}</span>
        <dt>${homeMessage([label])}</dt><dd>${number.format(value)}</dd>
        <p><strong>+${number.format(change)}</strong> <span>this month</span></p></div>`).join("")}</dl>
    <div class="account-demo-grid">
      <div class="account-demo-main">
        <section class="demo-panel demo-skills">${panelHeading("Skill Activity")}
          <table><thead><tr><th scope="col">Skill</th><th scope="col">Type</th><th scope="col">Status</th></tr></thead>
          <tbody>${sampleSkills.map(skill => `<tr><th scope="row"><a href="${skillUrl(skill.id)}" translate="no">${escapeHtml(skill.title)}</a></th><td>Offer</td><td><span class="demo-skill-status">Active</span></td></tr>`).join("")}</tbody></table>
        </section>
        <section class="demo-panel demo-matches">${panelHeading("Matches")}
          ${matches.map(([name, initials, id]) => {
            const skill = availableSkills.find(item => item.id === id);
            return `<details class="demo-match"><summary><span class="demo-avatar" aria-hidden="true">${initials}</span>
              <span><strong translate="no">${name}</strong><small>${skill.category}</small></span><span class="demo-match-view">View</span></summary>
              <div class="demo-match-detail"><p>${escapeHtml(skill.description)}</p><a href="${skillUrl(id)}">Explore this skill</a></div></details>`;
          }).join("")}
        </section>
      </div>
      <div class="account-demo-side">
        <a href="teach.html" class="demo-panel demo-quick-action"><span class="demo-stat-icon">${icon("plus")}</span>
          <span><strong>${homeMessage(["Offer a Skill"])}</strong><small>Post a skill you can share.</small></span><span aria-hidden="true">&#8599;</span></a>
        <a href="connections.html" class="demo-panel demo-quick-action"><span class="demo-stat-icon">${icon("discover")}</span>
          <span><strong>${homeMessage(["Find a Match"])}</strong><small>Find skills and people to learn with.</small></span><span aria-hidden="true">&#8599;</span></a>
        <section class="demo-panel demo-calendar">${panelHeading("Exchange Calendar")}
          <p class="demo-calendar-month" translate="no">${monthLabel}</p>
          <div class="demo-calendar-grid">
            ${Array.from({ length: 7 }, (_, index) => `<span class="demo-weekday" translate="no">${weekday.format(new Date(2024, 0, 7 + index))}</span>`).join("")}
            ${"<span aria-hidden=\"true\"></span>".repeat(firstDay)}
            ${Array.from({ length: monthLength }, (_, index) => {
              const day = index + 1;
              const currentDay = day === now.getDate() ? ' aria-current="date"' : "";
              if (!exchangeDays.includes(day)) return `<span${currentDay}>${number.format(day)}</span>`;
              const date = dateLabel.format(new Date(year, month, day));
              return `<button type="button" data-demo-date="${escapeHtml(date)}" aria-label="${escapeHtml(date)}" aria-pressed="${day === exchangeDays[0]}"${currentDay}>${number.format(day)}</button>`;
            }).join("")}
          </div>
          <p class="demo-calendar-status" role="status"><time translate="no">${dateLabel.format(new Date(year, month, exchangeDays[0]))}</time> <span>Demo exchange activity</span></p>
        </section>
      </div>
    </div>
    <aside id="demo-more-options" class="demo-options" popover aria-labelledby="demo-options-title">
      <h2 id="demo-options-title">More options</h2>
      <nav>
        ${pageLink("index", "Home").replace(' aria-current="page"', "")}
        <a href="index.html?tab=in-progress&amp;view=learning">My Progress</a>
        <a href="${profileLink}">${state.signedIn ? "View Profile" : "Login"}</a>
        <a href="index.html?tab=my-skills">My Skills</a>
        ${pageLink("messages", "Messages")}${pageLink("settings", "Settings")}${pageLink("contact", "Help Center")}
        ${state.signedIn ? '<button type="button" id="demo-logout">Logout</button>' : ""}
      </nav><p id="demo-options-status" role="status"></p>
    </aside>
  </div>`;

  const scene = content.querySelector(".account-demo");
  const trigger = scene.querySelector("#demo-options-trigger");
  const options = scene.querySelector("#demo-more-options");
  const showOptions = (x, y) => {
    if (!options.matches(":popover-open")) options.showPopover();
    const { width, height } = options.getBoundingClientRect();
    options.style.left = `${Math.max(8, Math.min(x, innerWidth - width - 8))}px`;
    options.style.top = `${Math.max(8, Math.min(y, innerHeight - height - 8))}px`;
  };
  trigger.addEventListener("click", () => {
    if (options.matches(":popover-open")) {
      options.hidePopover();
    } else {
      const rect = trigger.getBoundingClientRect();
      showOptions(rect.right - 224, rect.bottom + 6);
      options.querySelector("a").focus();
    }
  });
  options.addEventListener("toggle", () => trigger.setAttribute("aria-expanded", options.matches(":popover-open")));
  for (const type of ["contextmenu", "dblclick"]) {
    content.addEventListener(type, event => {
      if (event.target.closest("#demo-more-options") || (type === "dblclick" && event.target.closest("a, button, summary"))) return;
      event.preventDefault();
      const rect = trigger.getBoundingClientRect();
      showOptions(event.clientX || rect.left, event.clientY || rect.bottom + 6);
    });
  }
  scene.querySelectorAll("[data-demo-date]").forEach(button => button.addEventListener("click", () => {
    scene.querySelector('[data-demo-date][aria-pressed="true"]').setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    scene.querySelector(".demo-calendar-status time").textContent = button.dataset.demoDate;
  }));
  scene.querySelector("#demo-logout")?.addEventListener("click", () => {
    if (endDemoSession(scene.querySelector("#demo-options-status"))) location.replace("index.html");
  });
  animateHomeMessages(true);
}

function learningProgressMarkup(progress) {
  const enrolled = getSkills().filter(skill => Object.hasOwn(progress, skill.id)).map(skill => {
    const course = courses.find(item => item.id === skill.id);
    const done = progress[skill.id].length;
    const total = skill.lessons.length;
    const fraction = total ? done / total : 0;
    return { skill, course, done, total, fraction, hours: course ? Number.parseInt(course.duration, 10) : 0 };
  });
  const active = enrolled.filter(item => item.fraction < 1);
  const lessonsDone = enrolled.reduce((sum, item) => sum + item.done, 0);
  const completed = enrolled.length - active.length;
  const withHours = enrolled.filter(item => item.hours > 0);
  const mostHours = Math.max(1, ...withHours.map(item => item.hours));
  const hoursDone = withHours.reduce((sum, item) => sum + item.hours * item.fraction, 0);
  const formatHours = new Intl.NumberFormat(Object.hasOwn(skillSwapLanguages, state.language) ? state.language : "en", { maximumFractionDigits: 1 });
  const badges = [
    ...(lessonsDone ? [["First Lesson", "Completed your first lesson.", "star"]] : []),
    ...(completed ? [["First Skill Completed", "Completed every lesson in a skill.", "bookmark"]] : []),
  ];

  return `<section class="learning-progress" aria-labelledby="learning-progress-title">
    <header class="learning-progress-header">
      <div><h1 id="learning-progress-title">My Progress</h1><p>Track your lessons and pick up where you left off.</p></div>
      <dl class="learning-progress-stats">
        ${[[lessonsDone * 10, "Learning Points"], [lessonsDone, "Lessons Completed"], [badges.length, "Earned Badges"]].map(([value, label]) => `
          <div><dt>${homeMessage([label])}</dt><dd>${value}</dd></div>`).join("")}
      </dl>
    </header>
    <div class="learning-progress-grid">
      <section class="learning-progress-card learning-hours" aria-labelledby="learning-hours-title">
        <h2 id="learning-hours-title" class="learning-hours-label">${icon("progress")}<span>Learning Hours</span></h2>
        <p class="learning-hours-total"><strong>${formatHours.format(hoursDone)}</strong> <span>Estimated Hours</span></p>
        ${withHours.length ? `<ul class="learning-hours-chart">${withHours.map(({ skill, hours, fraction }) => `
          <li><span translate="no">${escapeHtml(skill.title)}</span><span>${formatHours.format(hours * fraction)} / ${formatHours.format(hours)}</span>
            <span class="learning-hours-track" aria-hidden="true"><span style="--duration:${hours / mostHours};--completed:${fraction}"></span></span></li>`).join("")}</ul>`
          : '<p class="learning-progress-note">No estimated hours to show yet.</p>'}
        <p class="learning-progress-note">Estimates use course duration and completed lessons.</p>
      </section>
      <section class="learning-progress-card learning-courses" aria-labelledby="learning-courses-title">
        <h2 id="learning-courses-title">${homeMessage(["Courses in Progress"])}</h2>
        <div class="learning-course-grid">${active.map(({ skill, course, done, total, fraction }) => `
          <article class="learning-course">
            <div class="learning-course-meta">${skillIcon(skill)}<span>${escapeHtml(skill.category)}</span></div>
            <h3 translate="no">${homeMessage([skill.title])}</h3>
            <p class="learning-course-detail"><span>${done} / ${total} <span>Lessons</span></span>${course ? `<span>${escapeHtml(course.level)}</span>` : ""}</p>
            <progress value="${done}" max="${total}" aria-label="${escapeHtml(skill.title)}"></progress>
            <div class="learning-course-footer"><strong>${Math.round(fraction * 100)}%</strong><a href="${skillUrl(skill.id)}">Continue Learning</a></div>
          </article>`).join("") || `<div class="learning-progress-empty">
            <p>${homeMessage(["No skills in progress yet."])}</p><a href="explore.html" class="button button-outline">Explore Skills</a></div>`}
        </div>
      </section>
      <section class="learning-progress-card" aria-labelledby="learning-badges-title">
        <h2 id="learning-badges-title">${homeMessage(["Earned Badges"])}</h2>
        ${badges.length ? `<ul class="learning-badge-list">${badges.map(([title, description, symbol]) => `<li>${icon(symbol)}
          <div><h3>${homeMessage([title])}</h3><p class="learning-progress-note">${description}</p></div></li>`).join("")}</ul>`
          : '<p class="learning-progress-note">Complete your first lesson to earn a badge.</p>'}
      </section>
      <section class="learning-progress-card" aria-labelledby="learning-certificates-title">
        <h2 id="learning-certificates-title">${homeMessage(["Certificates"])}</h2>
        <p class="learning-progress-note">No certificates yet.</p>
      </section>
    </div>
  </section>`;
}

function homeCard(title, symbol, body, action = "", id = "") {
  const badge = symbol => `<span class="metric-icon">${icon(symbol)}</span>`;
  const typed = (label, className = "home-typed") => `<span class="${className}" style="--letters: ${Math.max(1, Array.from(label).length)}">${escapeHtml(label)}</span>`;
  return `<section class="home-card${id ? " home-card-featured" : ""}"${id ? ` id="${id}" tabindex="-1" aria-labelledby="${id}-heading"` : ""}>
    <div class="home-card-heading"><h2${id ? ` id="${id}-heading"` : ""}>${badge(symbol)}${typed(title)}</h2>${action}</div>${body}</section>`;
}

function recentExchangesCard({ showArrows = false } = {}) {
  return homeCard("Recent Exchanges", "trades",
    `<div class="home-card-feature">
      ${showArrows ? `<div class="home-sharing-art home-exchange-art" aria-hidden="true">
        <div class="home-sharing-track">
          <span class="home-sharing-orbit"><span class="home-exchange-arrow">${icon("exchangeArrow")}</span></span>
          <span class="home-sharing-orbit"><span class="home-exchange-arrow">${icon("exchangeArrow")}</span></span>
        </div>
      </div>` : ""}
      <p class="home-card-status">No exchanges yet.</p>
      ${homeMessage(
        ["Find a skill that sparks your curiosity.", "Grow together, one exchange at a time."],
        ["Teach one thing.", "Learn something new."],
        ["Start with a conversation.", "Build a skill together."],
        ["Small exchanges build confidence.", "Keep learning from each other."],
      )}
    </div>`, "", "recent-exchanges");
}

function renderExchanges() {
  content.innerHTML = `
    ${recentExchangesCard({ showArrows: true })}
    <details class="exchange-details">
      <summary>More Details</summary>
      <div class="exchange-details-content">
        <h2>How Skill Exchanges Work</h2>
        <ol>
          <li><strong>Choose what you want to learn.</strong> Browse courses by level and check the lesson list before choosing a topic.</li>
          <li><strong>Share what you can teach.</strong> Post a skill and describe one thing you can help someone practice.</li>
          <li><strong>Find a partner.</strong> Open Connections to see suggested skills. Pick one topic each and agree on what you want to practice together.</li>
          <li><strong>Track your progress.</strong> Start the course and mark each lesson complete as you finish it.</li>
        </ol>
        <p>For example, you could practice a Web Development lesson and help your partner with a skill you already know.</p>
        <div class="actions">
          <a class="button button-primary" href="courses.html">Browse Courses</a>
          <a class="button button-outline" href="teach.html">Post a Skill</a>
        </div>
      </div>
    </details>`;
  animateHomeMessages(false);
}

function renderOverview() {
  const achievements = [
    ["The Newbie", "📚", "🍎", "web"], ["The Investigator", "🔍", "📒", "data"],
    ["The Buff", "🌍", "🔭", "cloud"], ["The Artist", "🎨", "✏️", "ui-ux"],
    ["The Virtuoso", "🎈", "🎵", "guitar"], ["The Crackerjack", "🏆", "✨", "react"],
  ];
  const upcoming = [
    ["The Perfectionist", "🎓", "qa"], ["The Undefeated", "🕶️", "python"], ["The Legend", "👑", "marketing"],
  ];
  const profile = state.signedIn ? state.profile : null;
  const points = profile
    ? Object.values(state.progress).reduce((sum, lessons) => sum + lessons.length * 10, 0)
    : 13290;
  content.innerHTML = `<div class="container learning-overview">
    <aside class="overview-sidebar" aria-label="Learning options">
      <a class="overview-brand" href="index.html"><img src="assets/skillswap-logo.jpeg" alt="">SkillSwap</a>
      <a class="overview-identity" href="${profile ? "profile.html" : "login.html"}">
        ${profile?.photo ? `<img src="${escapeHtml(profile.photo)}" alt="">` : icon("users")}
        <span translate="no">${escapeHtml(profile?.name || "Guest")}</span>
      </a>
      <nav>
        <a href="index.html?tab=wallet">My Scores</a>
        <a href="activity.html">Statistics</a>
        <a href="#overview-badges">My Badges</a>
        <a href="profile.html">Edit Profile</a>
        <button type="button" data-overview-topic="payments">How to Pay</button>
        <button type="button" data-overview-topic="leaders">Leaderboards</button>
        <a href="contact.html">Feedback</a>
        <a href="explore.html">Sandbox</a>
        ${profile ? '<button type="button" data-overview-logout>Logout</button>' : '<a href="login.html">Login</a>'}
      </nav>
      <p role="status" data-overview-status></p>
    </aside>
    <div class="overview-content">
      <header class="overview-heading">
        <h1><span class="home-typed overview-title" style="--letters: 8">Overview</span></h1>
        <section class="overview-score" aria-label="Total points">
          <span aria-hidden="true">🏅</span>
          <div><strong>${points.toLocaleString()}</strong> <small>${profile ? "Total Points" : "Sample Points"}</small></div>
          <button type="button" data-overview-topic="scores">Scores Explained</button>
        </section>
        <a class="button button-primary" href="explore.html">Play Now</a>
      </header>
      <section id="overview-badges" aria-labelledby="overview-badges-title">
        <h2 id="overview-badges-title">My Badges</h2>
        <ul class="overview-badges">
          ${achievements.map(([title, art, detail, skill]) => `<li><a href="${skillUrl(skill)}">
            <span class="overview-badge-art" aria-hidden="true"><span>${art}</span><span>${detail}</span></span>
            <strong>${title}</strong>
          </a></li>`).join("")}
        </ul>
      </section>
      <section aria-labelledby="overview-upcoming-title">
        <h2 id="overview-upcoming-title">Not Started</h2>
        <ul class="overview-upcoming">
          ${upcoming.map(([title, accessory, skill], index) => `<li><a href="${skillUrl(skill)}">
            <strong>${title}</strong>
            <span class="overview-character character-${index + 1}" aria-hidden="true"><span class="overview-shirt"></span><span class="overview-face">${accessory}</span></span>
          </a></li>`).join("")}
        </ul>
      </section>
    </div>
    <dialog class="header-dialog overview-dialog" aria-labelledby="overview-dialog-title">
      <h2 id="overview-dialog-title"></h2><div class="overview-dialog-body"></div>
      <form method="dialog"><button type="submit" class="button button-primary">Close</button></form>
    </dialog>
  </div>`;
  const dialog = content.querySelector(".overview-dialog");
  const topics = {
    payments: ["How to Pay", "<p>Explore SkillSwap learning activities without a payment in this preview.</p>"],
    leaders: ["Leaderboards", "<p>Sample rankings</p><ol><li>Anika Rao · 1,480 XP</li><li>Mateo Silva · 1,250 XP</li><li>Leena Shah · 980 XP</li></ol>"],
    scores: ["Scores Explained", "<p>Each completed lesson earns 10 learning points.</p>"],
  };
  content.querySelectorAll("[data-overview-topic]").forEach(button => {
    button.addEventListener("click", () => {
      const [title, description] = topics[button.dataset.overviewTopic];
      dialog.querySelector("h2").textContent = title;
      dialog.querySelector(".overview-dialog-body").innerHTML = description;
      dialog.showModal();
    });
  });
  content.querySelector("[data-overview-logout]")?.addEventListener("click", () => {
    if (endDemoSession(content.querySelector("[data-overview-status]"))) location.replace("index.html");
  });

  const cards = [...content.querySelectorAll(".overview-badge-art")];
  const figures = [...content.querySelectorAll(".overview-character")];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const colors = ["#ae77fb", "#6488ff", "#83ebcf"];
  let timer;
  let lastCard = -1;
  let turn = 0;
  function animateArt() {
    cards[lastCard]?.classList.remove("overview-art-active");
    const offset = 1 + Math.floor(Math.random() * (cards.length - 1));
    lastCard = (lastCard + offset) % cards.length;
    cards[lastCard].style.setProperty("--art-accent", colors[turn % colors.length]);
    cards[lastCard].classList.add("overview-art-active");
    const figure = turn % figures.length;
    const palette = (figure + 1 + Math.floor(turn / figures.length)) % colors.length;
    figures[figure].style.setProperty("--shirt", colors[palette]);
    turn += 1;
  }
  function updateArtMotion() {
    clearInterval(timer);
    if (reducedMotion.matches) return;
    animateArt();
    timer = setInterval(animateArt, 5000);
  }
  reducedMotion.addEventListener("change", updateArtMotion);
  updateArtMotion();
}

function renderHome() {
  const homeDestination = href => {
    const destination = new URL(href, location.href);
    destination.searchParams.set("from", "home");
    return `${href.split("?")[0]}${destination.search}`;
  };
  const tabs = [
    ["overview", "Overview", "category"], ["my-skills", "My Skills", "bookmark"],
    ["exchanges", "Exchanges", "trades"], ["in-progress", "Learning Overview", "progress"],
    ["activity", "Activity", "activity"],
  ];
  const directTabs = ["bookmarks", "wallet", "rating"];
  const requestedTab = query.get("tab");
  const active = [...tabs.map(([id]) => id), ...directTabs].includes(requestedTab) ? requestedTab : "overview";
  const progress = state.signedIn ? state.progress : {};
  const shared = state.signedIn ? [...state.shared].reverse() : [];
  const completed = Object.values(progress).reduce((sum, lessons) => sum + lessons.length, 0);
  const metrics = [
    [shared.length, "Skills Offered", "users", "explore.html?view=offered", "Shift+S"],
    [null, "Explore Skills", "category", "explore.html"],
    [null, "Connections", "discover", "connections.html"],
    [null, "Find Partner", "users", "connections.html", "F"],
    [0, "Rating", "star", "index.html?tab=rating", "R"],
  ];
  const bookmarks = state.signedIn ? getSkills().filter(skill => state.bookmarks.includes(skill.id)) : [];
  const postButton = `<a href="teach.html" class="button button-primary">${icon("plus")} Post Skill</a>`;
  const badge = symbol => `<span class="metric-icon">${icon(symbol)}</span>`;
  const typed = (label, className = "home-typed") => `<span class="${className}" style="--letters: ${Math.max(1, Array.from(label).length)}">${escapeHtml(label)}</span>`;
  const footerText = label => typed(label, "home-typed home-footer-typed");
  const tileLabel = label => typed(label, "home-typed home-shortcut-label");
  const card = homeCard;
  const empty = (symbol, text, href, label) => `<div class="home-empty">
    ${icon(symbol)}<p>${text}</p><a href="${href}" class="button button-outline">${label}</a></div>`;
  const list = items => `<ul class="home-list">${items.map(skill => `<li>
    <a href="${skillUrl(skill.id)}"><strong>${escapeHtml(skill.title)}</strong><small>${escapeHtml(skill.category)}</small></a>
  </li>`).join("")}</ul>`;
  const recentSkills = card("Your Recent Skills", "users",
    `<div class="home-card-feature">
      <div class="home-sharing-art" aria-hidden="true">
        <div class="home-sharing-track">
          <span class="home-sharing-orbit"><span class="home-sharing-figure"></span></span>
          <span class="home-sharing-orbit"><span class="home-sharing-figure"></span></span>
        </div>
      </div>
      ${homeMessage(["Share what you know.", "Learn what inspires you."])}
      ${shared.length ? "" : '<p class="home-card-status">No skills posted yet.</p>'}
    </div>${shared.length ? `${list(shared.slice(0, 4))}<div class="actions">${postButton}</div>` : ""}`,
    `<div class="home-card-actions">
      <a href="teach.html" class="button home-card-pill">Add Skill</a>
      ${shared.length ? "" : '<a href="teach.html" class="button button-outline">Post your first skill</a>'}
    </div>`, "recent-skills");
  const exchanges = recentExchangesCard();
  const sections = {
    overview: `<div class="home-grid">${recentSkills}${exchanges}</div>`,
    "my-skills": card("My Skills", "users", shared.length ? list(shared) : empty("users", "No skills posted yet.", "teach.html", "Post a Skill"), postButton),
    "in-progress": active === "in-progress" ? learningProgressMarkup(progress) : "",
    rating: card("Rating", "star", '<p>No ratings yet.</p>'),
    bookmarks: card("Bookmarks", "bookmark", bookmarks.length ? list(bookmarks) : empty("bookmark", "Save a skill from its details page to find it here.", "explore.html", "Explore Skills")),
    wallet: card("Learning Wallet", "wallet", `<div class="home-note"><p class="points-total">${completed * 10} learning points</p>
      <p>Each completed lesson earns 10 points in this preview.</p></div>`),
  };
  if (focusedHomeView && sections[active]) {
    pageBody(sections[active]);
    animateHomeMessages(active === "in-progress");
    return;
  }
  const socialLinks = [
    ["facebook", "Facebook", "https://www.facebook.com/"],
    ["whatsapp", "WhatsApp", "https://www.whatsapp.com/"],
    ["instagram", "Instagram", "https://www.instagram.com/"],
    ["linkedin", "LinkedIn", "https://www.linkedin.com/"],
    ["youtube", "YouTube", "https://www.youtube.com/"],
    ["telegram", "Telegram", "https://telegram.org/"],
    ["discord", "Discord", "https://discord.com/"],
    ["reddit", "Reddit", "https://www.reddit.com/"],
    ["x", "X", "https://x.com/"],
    ["threads", "Threads", "https://www.threads.com/"],
  ];

  content.innerHTML = `<div class="container page-body home-dashboard${active === "overview" ? " home-dashboard-overview" : ""}">
    ${active === "in-progress" ? "" : `<header class="home-intro">
      <h1>${state.signedIn ? `Welcome <span translate="no">${typed(state.profile.name)}</span>` : typed("Welcome", "home-typed home-guest-welcome")}</h1>
    </header>`}
    <div class="home-tiles${active === "in-progress" ? " home-tiles-progress" : ""}">
      <section class="home-metrics" aria-label="Your SkillSwap summary">${metrics.map(([value, label, symbol, href, shortcut], index) =>
        `<a href="${homeDestination(href)}" class="home-metric"${shortcut ? ` aria-keyshortcuts="${shortcut}"` : ""} style="--motion-order: ${index}"><span class="metric-copy">${tileLabel(label)}${value === null ? "" : `<strong${symbol === "star" ? ' class="rating-count" aria-label="0 ratings"' : ""}>${value}</strong>`}</span>
          ${badge(symbol)}</a>`).join("")}</section>
      <nav class="home-tabs" aria-label="Home dashboard sections">${tabs.map(([id, label, symbol], index) => {
        const href = { overview: "index.html", activity: "activity.html", exchanges: "exchanges.html", "in-progress": "overview.html" }[id] ?? `index.html?tab=${id}`;
        return `<a class="home-metric" aria-keyshortcuts="${id === "in-progress" ? "I" : label[0]}" style="--motion-order: ${metrics.length + index}" href="${homeDestination(href)}">${tileLabel(label)}${badge(symbol)}</a>`;
      }).join("")}</nav>
    </div>
    ${sections[active]}
    <footer class="home-footer" aria-label="About SkillSwap and social links">
      <div class="home-footer-about">
        <a href="index.html" class="home-footer-logo" aria-label="SkillSwap home"><img src="assets/skillswap-logo.jpeg" width="457" height="375" alt=""></a>
        <p><strong>SkillSwap</strong>${footerText("Find skills to learn and share what you know.")}</p>
      </div>
      <nav class="home-footer-links" aria-label="SkillSwap links">
        <span class="home-footer-copyright">© 2026 SkillSwap</span>
        ${pageLink("explore", "Explore")}
        ${pageLink("dashboard", "Dashboard")}
        ${pageLink("messages", "Community")}
        ${pageLink("contact", "Contact")}
      </nav>
      <nav class="home-social" aria-label="Social media">${socialLinks.map(([symbol, label, href], index) =>
        `<a class="social-link social-${symbol}" style="--social-order: ${socialLinks.length - 1 - index}" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${label} (opens in a new tab)"><span class="social-face">${icon(symbol)}</span></a>`).join("")}</nav>
    </footer>
  </div>`;
  animateHomeMessages(active === "in-progress");
  const socialNav = content.querySelector(".home-social");
  if (typeof IntersectionObserver === "function") {
    const footer = socialNav.closest(".home-footer");
    const origin = footer.querySelector('.home-footer-links a[href="contact.html"]') ?? footer.querySelector(".home-footer-links a:last-child");
    const socialLinks = socialNav.querySelectorAll(".social-link");
    const positionSocialLogos = () => {
      const start = origin.getBoundingClientRect();
      const viewportRight = document.documentElement.clientWidth;
      for (const link of socialLinks) {
        const end = link.getBoundingClientRect();
        const horizontalOffset = start.left + start.width / 2 - end.left - end.width / 2;
        link.style.setProperty("--social-x", `${Math.min(-16, horizontalOffset)}px`);
        link.style.setProperty("--social-y", `${start.top + start.height / 2 - end.top - end.height / 2}px`);
        link.style.setProperty("--social-exit-x", `${Math.max(0, viewportRight - end.right)}px`);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      positionSocialLogos();
      socialNav.classList.add("social-animation");
      if (typeof ResizeObserver === "function") {
        const resizeObserver = new ResizeObserver(positionSocialLogos);
        resizeObserver.observe(footer);
        resizeObserver.observe(document.documentElement);
      }
      observer.disconnect();
    });
    observer.observe(socialNav);
  }
  if (["#recent-skills", "#recent-exchanges"].includes(location.hash)) {
    content.querySelector(location.hash)?.focus();
  }
}

function renderDashboard() {
  const progress = state.signedIn ? state.progress : {};
  const enrolled = getSkills().filter(skill => Object.hasOwn(progress, skill.id));
  const total = enrolled.reduce((sum, skill) => sum + skill.lessons.length, 0);
  const done = enrolled.reduce((sum, skill) => sum + progress[skill.id].length, 0);
  const percentage = total ? Math.round(done / total * 100) : 0;
  const recommendation = skills.find(skill => skill.id === "next");
  workspace(`
    ${heading(state.signedIn ? `<span>Welcome back,</span> <span translate="no">${escapeHtml(state.profile.name)}!</span>` : "Dashboard", "Pick up where you left off or find a new course.")}
    ${statCards([[enrolled.length, "Enrolled Skills"], [state.signedIn ? state.shared.length : 0, "Shared Skills"], [done, "Lessons Completed"], [`${percentage}%`, "Overall Progress"]])}
    <section class="screen-card"><div class="section-heading"><h2>Recent Activity</h2><a href="messages.html?tab=notifications">Notifications</a></div>
      ${recentActivityMarkup()}</section>
    <section class="screen-card"><div class="section-heading"><h2>My Learning Progress</h2><div class="section-links">
      <a href="courses.html?list=mine">My Courses</a><a href="courses.html">Browse Courses</a></div></div>
      ${enrolled.map(skill => {
        const completed = progress[skill.id].length;
        return `<div class="progress-row">
          <div><a href="${skillUrl(skill.id)}">${escapeHtml(skill.title)}</a><span>${completed} / ${skill.lessons.length} <span>Lessons</span></span></div>
          <progress value="${completed}" max="${skill.lessons.length}" aria-label="${escapeHtml(skill.title)} progress"></progress>
        </div>`;
      }).join("") || "<p>Start a skill to see your progress here.</p>"}
    </section>
    <section class="screen-card"><h2>Recommended for You</h2><h3>Next.js Basics</h3><p>${recommendation.description}</p>
      <a href="${skillUrl("next")}" class="button button-primary">View Course</a></section>`);
}


function tabButtons(tabs, selected) {
  return tabs.map(tab => `<button type="button" data-tab="${tab}" aria-pressed="${tab === selected}">
    ${tab[0].toUpperCase() + tab.slice(1)}</button>`).join("");
}

function bindTabs(render) {
  content.querySelectorAll("[data-tab]").forEach(button => button.addEventListener("click", () => selectPageTab(render, button.dataset.tab)));
}

function selectPageTab(render, tab, remember = true) {
  const previous = content.querySelector('[data-tab][aria-pressed="true"]')?.dataset.tab;
  if (previous && previous !== tab && remember) pageTabHistory.push(() => selectPageTab(render, previous, false));
  render(tab);
  content.querySelector(`[data-tab="${tab}"]`)?.focus();
}

function renderTeach() {
  pageBody(`
    ${heading("Share Your Skill", "Teach what you know. Give learners a clear idea of what they can practice.")}
    <form class="screen-card stacked-form" id="teach-form">
      <label>Skill Title<input name="title" required maxlength="70" placeholder="e.g. Advanced JavaScript"></label>
      <label>Description<textarea name="description" required maxlength="450" rows="4" placeholder="What will someone learn?"></textarea></label>
      <label>Category<select name="category" required><option value="">Select Category</option>${filterOptions(categories)}</select></label>
      <label>Learning Topics<textarea name="topics" required maxlength="500" rows="3" placeholder="One topic per line"></textarea></label>
      <label>Upload Thumbnail (optional)<input name="thumbnail" type="file" accept="image/jpeg,image/png,image/webp"></label>
      <button class="button button-primary" type="submit">Publish Skill</button><p role="status"></p>
    </form>`);
  const form = document.querySelector("#teach-form");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const values = new FormData(form);
    const title = values.get("title").trim();
    const description = values.get("description").trim();
    const lessons = values.get("topics").split(/\r?\n/).map(topic => topic.trim()).filter(Boolean);
    if (!title || !description || !lessons.length) {
      setStatus(form, "Enter a title, description, and at least one learning topic.");
      return;
    }
    const id = `shared-${Date.now()}-${state.shared.length}`;
    const submit = form.querySelector("[type=submit]");
    submit.disabled = true;
    try {
      const thumbnail = await readPreviewImage(values.get("thumbnail"));
      const shared = [...state.shared, { id, title, description, lessons, thumbnail, category: values.get("category"), icon: "✦", color: "purple" }];
      if (!saveLearningUpdate({ shared }, "Skill posted", title)) {
        setStatus(form, "The browser could not save this skill. Check available browser storage and try again.");
        return;
      }
      location.href = skillUrl(id);
    } catch (error) {
      setStatus(form, error.message);
    } finally {
      submit.disabled = false;
    }
  });
}

function renderProfile(section = query.get("tab") === "skills" ? "skills" : "about") {
  const { name, role, bio } = state.profile;
  const initials = name.split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
  const enrolled = getSkills().filter(skill => Object.hasOwn(state.progress, skill.id));
  const done = enrolled.reduce((sum, skill) => sum + state.progress[skill.id].length, 0);
  const skillList = list => list.length
    ? `<ul class="record-list">${list.map(skill => `<li><a href="${skillUrl(skill.id)}">${escapeHtml(skill.title)}</a></li>`).join("")}</ul>`
    : "<p>Nothing here yet.</p>";
  const panes = {
    about: `<h2>About</h2><p>${escapeHtml(bio || "Add a short bio in Settings.")}</p>
      <h3>Skills I’m Learning</h3>${skillList(enrolled)}`,
    skills: `<h2>Skills Shared</h2>${skillList(state.shared)}${pageLink("teach", "Share a Skill", "button button-outline")}`,
    courses: `<h2>Enrolled Skills</h2>${skillList(enrolled)}`,
    activity: `<h2>Activity</h2><p>${done} lessons completed and ${state.shared.length} skills shared in this preview.</p>`,
  };
  pageBody(`
    <div class="detail-header">
      ${state.profile.photo
        ? `<img class="profile-avatar" src="${escapeHtml(state.profile.photo)}" width="74" height="74" alt="">`
        : `<span class="profile-avatar" aria-hidden="true">${escapeHtml(initials)}</span>`}
      <div>${heading(`<span translate="no">${escapeHtml(name)}</span>`, `<span translate="no">${escapeHtml(role || "SkillSwap learner")}</span>`)}
      ${pageLink("settings", "Edit Profile", "button button-primary")}</div>
    </div>
    ${statCards([[state.shared.length, "Skills Shared"], [enrolled.length, "Enrolled Skills"], [done * 10, "Learning Points"]])}
    <article class="screen-card tab-card">
      <div class="tab-bar" aria-label="Profile sections">${tabButtons(["about", "skills", "courses", "activity"], section)}</div>
      <div class="tab-content">${panes[section]}</div>
    </article>`);
  bindTabs(renderProfile);
}

const inbox = {
  messages: [
    ["priya", "Priya Sharma", "Let's connect for a React session! I'm free this weekend.", "2m ago"],
    ["rahul", "Rahul Kumar", "Thanks for sharing the resource. The practice exercise helped me understand state.", "1h ago"],
    ["sneha", "Sneha Patel", "Can you help me review my first Python program?", "3h ago"],
    ["arjun", "Arjun Reddy", "I finished the web design lesson and would like feedback on my layout.", "1d ago"],
  ],
  notifications: [
    ["progress", "Learning progress", "Your completed lessons are visible in My Learning Progress.", "Today"],
    ["recommendation", "Course recommendation", "Next.js Basics is available in Browse / Courses.", "Yesterday"],
  ],
};

function renderMessages(section = query.get("tab") === "notifications" ? "notifications" : "messages") {
  const notificationsOnly = focusedHomeView && section === "notifications";
  const entries = section === "notifications" ? sessionNotifications() : state.signedIn ? inbox.messages : [];
  workspace(`
    ${notificationsOnly ? "<h1>Notifications</h1>" : heading("Messages / Notifications", "Browse example conversations and learning updates.")}
    <section class="screen-card tab-card">
      ${notificationsOnly ? "" : `<div class="tab-bar" aria-label="Inbox sections">${tabButtons(["messages", "notifications"], section)}</div>`}
      <div class="tab-content inbox-list">${entries.map(([id, sender, message, time]) => {
        const read = state.read.includes(id);
        return `<details class="inbox-item" data-message="${escapeHtml(id)}">
          <summary><strong>${escapeHtml(sender)}</strong><span>${escapeHtml(time)}${read ? "" : '<span class="unread-mark"> · Unread</span>'}</span></summary>
          <p>${escapeHtml(message)}</p>
        </details>`;
      }).join("") || "<p>No updates yet.</p>"}</div>
    </section>`);
  bindTabs(renderMessages);
  content.querySelectorAll("[data-message]").forEach(item => item.addEventListener("toggle", () => {
    const id = item.dataset.message;
    if (item.open && !state.read.includes(id)) {
      state.read = [...state.read, id];
      saveState();
      item.querySelector(".unread-mark")?.remove();
      updateNotificationBadge();
    }
  }));
}

function renderSettings(section = "account") {
  const { profile, preferences } = state;
  const panes = {
    account: `<label>Name<input name="name" required maxlength="60" value="${escapeHtml(profile.name)}"></label>
      <label>Email<input type="email" name="email" required maxlength="120" value="${escapeHtml(profile.email)}"></label>
      <label>Profile Headline<input name="role" maxlength="90" value="${escapeHtml(profile.role)}"></label>
      <label>About You<textarea name="bio" rows="3" maxlength="400">${escapeHtml(profile.bio)}</textarea></label>
      <label>Profile Picture (optional)<input name="photo" type="file" accept="image/jpeg,image/png,image/webp"></label>`,
    privacy: `<label class="checkbox-label"><input type="checkbox" name="visibility" ${preferences.visibility ? "checked" : ""}> Prefer a visible profile</label>
      <p>This preview saves the setting on this browser. It has no public profiles.</p>`,
    notifications: `<label class="checkbox-label"><input type="checkbox" name="notifications" ${preferences.notifications ? "checked" : ""}> Enable learning reminders</label>
      <p>This preview records your preference. Reminders require a connected service.</p>`,
  };
  workspace(`
    ${heading("Settings", "Update your profile and preferences for this browser.")}
    <section class="screen-card tab-card">
      <div class="tab-bar" aria-label="Settings sections">${tabButtons(["account", "privacy", "notifications"], section)}</div>
      <form class="stacked-form tab-content" id="settings-form">
        ${panes[section]}<button class="button button-primary" type="submit">Save Changes</button><p role="status"></p>
      </form>
    </section>${section === "notifications" ? `<dialog class="header-dialog notification-confirmation" aria-labelledby="notification-confirmation-title">
      <h2 id="notification-confirmation-title">Notifications</h2>
      <p></p>
      <form method="dialog"><button class="button button-primary">OK</button></form>
    </dialog>` : ""}`);
  bindTabs(renderSettings);
  const form = document.querySelector("#settings-form");
  const confirmation = document.querySelector(".notification-confirmation");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (section === "account") {
      const values = new FormData(form);
      const profileValues = Object.fromEntries(["name", "email", "role", "bio"].map(key => [key, values.get(key).trim()]));
      if (!profileValues.name) {
        setStatus(form, "Enter a name for your profile.");
        return;
      }
      const submit = form.querySelector("[type=submit]");
      submit.disabled = true;
      try {
        const photo = await readPreviewImage(values.get("photo"));
        state.profile = { ...state.profile, ...profileValues, ...(photo ? { photo } : {}) };
      } catch (error) {
        setStatus(form, error.message);
        return;
      } finally {
        submit.disabled = false;
      }
    } else {
      const preference = section === "privacy" ? "visibility" : "notifications";
      state.preferences = { ...state.preferences, [preference]: form.elements[preference].checked };
    }
    const message = persistedMessage("Changes saved.");
    if (confirmation) {
      confirmation.querySelector("p").textContent = message;
      confirmation.showModal();
    } else {
      setStatus(form, message);
    }
  });
}

function demoAuthFields(signingUp, prefix = "", requireName = signingUp) {
  return `<label>${signingUp ? "Name" : requireName ? "Username" : "Username (optional)"}
    <input name="name" maxlength="60" placeholder="Your display name" autocomplete="off"${requireName ? " required" : ""}>
  </label>
  <label>Email Address<input type="email" name="email" required maxlength="120" placeholder="you@example.com" autocomplete="off"></label>
  <label>Demo Password<input type="password" name="password" required minlength="6" autocomplete="off" aria-describedby="${prefix}password-help"></label>
  <p id="${prefix}password-help">Use a made-up password with at least six characters. The preview does not save it.</p>`;
}

function demoAccountData({ profile, shared, progress, preferences, read, bookmarks, activity }) {
  return { profile, shared, progress, preferences, read, bookmarks, activity };
}

function saveDemoSession(form, signingUp) {
  if (!form.reportValidity()) return false;
  const email = form.elements.email.value.trim();
  const accountKey = email.toLowerCase();
  const previousKey = state.profile.email.toLowerCase();
  const demoProfiles = { ...state.demoProfiles, [previousKey]: demoAccountData(state) };
  const account = Object.hasOwn(demoProfiles, accountKey) ? demoProfiles[accountKey] : {
    profile: { name: "", email, role: "", bio: "" },
    shared: [], progress: {}, preferences: { ...defaultState.preferences }, read: [], bookmarks: [], activity: [],
  };
  const name = form.elements.name.value.trim() || (!signingUp && account.profile.name);
  if (!name) {
    setStatus(form, "Enter a name for your demo profile.");
    return false;
  }
  delete demoProfiles[accountKey];
  const previousState = state;
  state = { ...state, ...account, profile: { ...account.profile, name, email }, demoProfiles, signedIn: true };
  if (!saveState()) {
    state = previousState;
    setStatus(form, "This browser could not save the demo session.");
    return false;
  }
  form.elements.password.value = "";
  return true;
}

function loginLamp(id, links = "") {
  return `<div class="login-scene">
    <div class="lamp-fixtures" aria-hidden="true">
      <span class="lamp-beam"></span><span class="lamp-pole"></span>
      <span class="lamp-base"></span><span class="lamp-shade"></span>
      <span class="lamp-dust"></span>
    </div>
    ${links}
    <button type="button" class="lamp-switch" id="${id}" aria-label="Sign in with the lamp cord">
      <span class="lamp-cord" aria-hidden="true"></span>
    </button>
  </div>`;
}

function bindLampSwitch(lampSwitch, submit) {
  const panel = lampSwitch.closest(".lamp-login");
  let pull = null;
  let suppressClick = false;
  const signInWithLamp = () => {
    if (submit()) {
      panel.classList.remove("lamp-dimmed");
      panel.classList.add("lamp-pulled");
    }
  };
  const resetPull = () => {
    pull = null;
    lampSwitch.classList.remove("is-pulling");
    lampSwitch.style.removeProperty("--cord-pull");
  };
  lampSwitch.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    pull = { id: event.pointerId, start: event.clientY, distance: 0 };
    lampSwitch.setPointerCapture(event.pointerId);
    lampSwitch.classList.add("is-pulling");
  });
  lampSwitch.addEventListener("pointermove", event => {
    if (pull?.id !== event.pointerId) return;
    pull.distance = Math.max(0, Math.min(84, event.clientY - pull.start));
    lampSwitch.style.setProperty("--cord-pull", `${pull.distance}px`);
  });
  lampSwitch.addEventListener("pointerup", event => {
    if (pull?.id !== event.pointerId) return;
    const completed = Math.max(pull.distance, event.clientY - pull.start) >= 36;
    suppressClick = completed;
    resetPull();
    if (completed) signInWithLamp();
  });
  lampSwitch.addEventListener("lostpointercapture", resetPull);
  lampSwitch.addEventListener("click", event => {
    if (suppressClick && event.detail > 0) {
      suppressClick = false;
      return;
    }
    signInWithLamp();
  });
}

function renderAuth() {
  const signingUp = current === "signup";
  const lamp = loginLamp("lamp-switch", `<nav class="lamp-auth-options" aria-label="Account options">
      <a href="login.html" aria-current="page">Login</a><a href="signup.html">Sign Up</a>
    </nav>`);
  pageBody(`
    <div class="auth-layout screen-card${signingUp ? "" : " lamp-login lamp-dimmed"}">
      ${signingUp ? `<div class="auth-art"><strong>SkillSwap</strong><p>Learn · Share · Grow</p>
        <img src="assets/skill-swap-hero.webp" width="1200" height="800" alt="">
      </div>` : lamp}
      <form class="stacked-form auth-form" id="auth-form">
        ${heading(signingUp ? "Join SkillSwap" : "Welcome Back!", "Open a demo profile on this browser. Use example details.")}
        ${demoAuthFields(signingUp)}
        ${signingUp ? '<p class="auth-login-before-signup">Already have an account? <a href="login.html">Login</a></p>' : ""}
        <button class="button button-primary" id="auth-submit" ${signingUp ? 'type="submit"' : 'type="button" aria-describedby="sign-in-help"'}>${signingUp ? "Create Account" : "Sign In"}</button>
        ${signingUp ? "" : '<p id="sign-in-help">Hover over Sign In for 3 seconds, or activate the lamp cord by pulling, clicking, or pressing Enter or Space.</p>'}
        <p role="status"></p>
        ${signingUp ? "" : '<p>New to SkillSwap? <a href="signup.html">Sign Up</a></p>'}
      </form>
    </div>`);
  const form = document.querySelector("#auth-form");
  let submitted = false;
  const completeAuth = () => {
    if (submitted || !saveDemoSession(form, signingUp)) return;
    submitted = true;
    location.href = signingUp ? "dashboard.html" : "index.html";
  };
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (signingUp) completeAuth();
  });
  const lampSwitch = document.querySelector("#lamp-switch");
  if (lampSwitch) {
    const signIn = form.querySelector("#auth-submit");
    let holdTimer;
    const clearHold = () => {
      clearTimeout(holdTimer);
      holdTimer = undefined;
      signIn.classList.remove("is-holding");
    };
    const startHold = () => {
      if (holdTimer !== undefined || submitted || !form.checkValidity()) return;
      signIn.classList.add("is-holding");
      holdTimer = setTimeout(() => {
        clearHold();
        completeAuth();
      }, 3000);
    };
    signIn.addEventListener("click", () => {
      clearHold();
      completeAuth();
    });
    signIn.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse") startHold();
    });
    signIn.addEventListener("pointerdown", event => {
      if (event.isPrimary && event.pointerType !== "mouse") startHold();
    });
    for (const type of ["pointerleave", "pointercancel", "blur"]) signIn.addEventListener(type, clearHold);
    signIn.addEventListener("pointerup", event => {
      if (event.pointerType !== "mouse") clearHold();
    });
    for (const type of ["keydown", "keyup"]) signIn.addEventListener(type, event => {
      if (event.key !== " " && event.key !== "Enter") return;
      event.preventDefault();
      if (type === "keyup") clearHold();
      else if (!event.repeat) startHold();
    });
    form.addEventListener("input", clearHold);
    window.addEventListener("blur", clearHold);
    bindLampSwitch(lampSwitch, () => {
      clearHold();
      completeAuth();
      return submitted;
    });
  }
}

function renderContact() {
  pageBody(`
    ${heading("About / Contact", "SkillSwap helps people find a skill to learn, share what they know, and practice together.")}
    <div class="contact-grid">
      <section class="screen-card">
        <h2>About SkillSwap</h2>
        <p>Explore topics from programming and design to marketing. Follow a learning path to track progress or publish a skill with your own practice topics.</p>
        <img class="contact-illustration" src="assets/skill-swap-hero.webp" width="1200" height="800" alt="">
        ${pageLink("explore", "Explore Skills", "button button-outline")}
      </section>
      <form class="screen-card stacked-form" id="contact-form">
        <h2>Contact Us</h2>
        <p>Try the contact form with example details. This preview saves one draft on this browser.</p>
        <label>Email Address<input type="email" name="email" required maxlength="120"></label>
        <label>Your Message<textarea name="message" required maxlength="1000" rows="5" placeholder="Type your message"></textarea></label>
        <button class="button button-primary" type="submit">Save Message Draft</button>
        <p role="status"></p>
      </form>
      <section class="screen-card" id="help-center">
        <h2>Help Center</h2>
        <ul class="record-list"><li>${pageLink("explore", "Find a skill")}</li>
          <li>${pageLink("teach", "Share a skill")}</li><li>${pageLink("dashboard", "Track learning progress")}</li></ul>
      </section>
    </div>`);
  const form = document.querySelector("#contact-form");
  if (state.contactDraft) {
    form.elements.email.value = state.contactDraft.email;
    form.elements.message.value = state.contactDraft.message;
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    const message = form.elements.message.value.trim();
    if (!message) {
      setStatus(form, "Enter a message for your draft.");
      return;
    }
    state.contactDraft = { email: form.elements.email.value.trim(), message };
    setStatus(form, persistedMessage("Message draft saved on this browser."));
  });
}

const renderers = {
  index: renderHome, overview: renderOverview, exchanges: renderExchanges, explore: renderExplore, courses: renderCourses, dashboard: renderDashboard, skill: renderSkill,
  teach: renderTeach, profile: renderProfile, messages: renderMessages, settings: renderSettings,
  login: renderAuth, signup: renderAuth, contact: renderContact,
};
if (current === "index" && query.get("tab") === "matches") {
  location.replace("connections.html");
} else if (current === "index" && query.get("tab") === "activity") {
  location.replace("activity.html");
} else if (current === "index" && query.get("tab") === "exchanges") {
  location.replace("exchanges.html");
} else if (current === "index" && query.get("tab") === "in-progress" && query.get("view") !== "learning") {
  if (query.get("view") === "account") {
    document.body.classList.add("profile-header-only");
    renderHeader();
    renderAccountDemo();
  } else {
    location.replace("overview.html");
  }
} else {
  renderHeader();
  if (!state.signedIn && ["profile", "settings", "teach"].includes(current)) {
    pageBody(`${heading("Sign in to SkillSwap", "Use your demo profile to continue.")} ${pageLink("login", "Login", "button button-primary")}`);
  } else {
    renderers[current]?.();
  }
}
localizeSkillSwap(state.language);

const exchangeArt = content.querySelector(".home-exchange-art");
if (exchangeArt && typeof IntersectionObserver === "function") {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    exchangeArt.classList.add("is-visible");
    observer.disconnect();
  }, { threshold: .5 });
  observer.observe(exchangeArt);
}
