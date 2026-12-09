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

const defaultState = {
  profile: exampleProfile, shared: [], progress: { react: [0, 1], python: [], "ui-ux": [] },
  preferences: { visibility: true, notifications: true }, read: [], bookmarks: [], signedIn: false,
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

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

const current = document.body.dataset.page || "index";
const content = document.querySelector("[data-page-content]");
const query = new URLSearchParams(location.search);

function pageLink(page, label, className = "") {
  const active = current === page ? ' aria-current="page"' : "";
  return `<a href="${page}.html" class="${className}"${active}>${label}</a>`;
}

function keyHint(keys) {
  return `<kbd class="key-hint">${keys}</kbd>`;
}

function renderHeader() {
  const currentView = `${current}.html${location.search}`;
  const activeLanguage = Object.hasOwn(skillSwapLanguages, state.language) ? state.language : "en";
  const mainLinks = [
    ["explore.html", "Discover", "discover"],
    ["index.html?tab=exchanges", "My Trades", "trades", undefined, "E"],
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
    const shortcut = { index: "H", profile: "P", messages: "N", contact: "C + C" }[page];
    return `<li>${pageLink(page, `${icon(symbol)}<span>${label}</span>${shortcut ? keyHint(shortcut) : ""}`)}</li>`;
  };
  const morePages = pages.slice(5).filter(([page]) => page !== "login" && page !== "signup");
  const shell = document.querySelector("[data-site-header]");
  const brand = `<button type="button" id="menu-toggle" class="wordmark" aria-label="SkillSwap navigation (press H twice)" aria-expanded="false" aria-controls="side-panel">
    <span class="brand-icon" aria-hidden="true">
      <img class="brand-art" src="assets/skillswap-logo.jpeg" width="457" height="375" alt="">
      ${keyHint("H + H")}
    </span></button>`;
  shell.innerHTML = `
    <header class="brand-bar">
      <div class="header-brand">${brand}<span class="header-home"><a href="index.html" class="header-name" aria-keyshortcuts="H">SkillSwap</a>${keyHint("H")}</span></div>
      <form class="header-search" action="explore.html" role="search" aria-label="Search all skills" tabindex="-1" hidden>
        <input name="topic" type="search" aria-label="Search skills" aria-keyshortcuts="S /" aria-controls="search-suggestions" autocomplete="off" placeholder="Search skills" value="${escapeHtml(current === "explore" ? query.get("topic") : "")}">
        <span class="search-opening-copy" aria-hidden="true">Search skills</span>
        <button type="submit" aria-label="Search">${icon("discover")}</button>
        ${keyHint("S")}
        ${current === "explore" && query.get("view") === "offered" ? '<input type="hidden" name="view" value="offered">' : ""}
        <ul id="search-suggestions" class="search-suggestions" aria-label="Suggested skills" hidden></ul>
      </form>
      <span class="header-search-hint" title="Press S to search">${keyHint("S")}</span>
      <div class="header-actions">
        <div class="header-support">
          <span class="header-support-hint" aria-label="Press C three times for Contact Support and Help Center">${keyHint("C")} + ${keyHint("C")} + ${keyHint("C")}</span>
          <div class="header-support-popup" id="support-popup" role="region" aria-label="Support" tabindex="-1" hidden>
            <div class="header-support-title">${icon("help")}<span>Contact Support | Help Center</span></div>
            <ul>
              <li>${pageLink("contact", "Contact Support")}</li>
              <li><details><summary>Help Center</summary>
                <ul>
                  <li>${pageLink("explore", "Find a skill")}</li>
                  <li>${pageLink("teach", "Share a skill")}</li>
                  <li>${pageLink("dashboard", "Track learning progress")}</li>
                </ul>
              </details></li>
            </ul>
          </div>
        </div>
        <div class="header-auth" role="group" aria-label="Account. Press L for Login or S for Sign Up after the text appears." aria-keyshortcuts="L" tabindex="-1" hidden>
          ${icon("account")}<span class="header-auth-copy">Login | Sign Up</span><span class="header-auth-keys">${keyHint("L")} ${keyHint("S")}</span>
        </div>
        <span class="header-auth-hint" title="Press L to open account options. Then press L for Login or S for Sign Up.">${keyHint("L")} → ${keyHint("S")}</span>
        <div class="header-language">
          <button class="language-toggle" type="button" aria-label="Change language" aria-keyshortcuts="G" aria-controls="language-popup" aria-expanded="false">${icon("globe")}${keyHint("G")}</button>
          <div class="language-popup" id="language-popup" role="region" aria-label="Choose a language" hidden>
            <div class="header-support-title">${icon("globe")}<span>Choose a language</span></div>
            <ul translate="no">${Object.entries(skillSwapLanguages).map(([code, name]) =>
              `<li><button type="button" data-language="${code}" lang="${code}" aria-pressed="${code === activeLanguage}">${name}</button></li>`).join("")}</ul>
            <p role="status"></p>
          </div>
        </div>
        <a class="header-action header-notifications" href="messages.html?tab=notifications" aria-label="Notifications" aria-keyshortcuts="N">
          ${icon("bell")}<span class="header-unread" aria-hidden="true" hidden></span>${keyHint("N")}
        </a>
        <a class="header-action header-profile" href="profile.html" aria-label="Profile" aria-keyshortcuts="P">
          ${state.profile.photo ? `<img src="${escapeHtml(state.profile.photo)}" alt="">` : icon("users")}${keyHint("P")}
        </a>
      </div>
    </header>
    <button type="button" class="drawer-backdrop" id="drawer-backdrop" aria-label="Close navigation" hidden></button>
    <aside id="side-panel" class="side-panel" aria-label="SkillSwap options" tabindex="-1" hidden>
      <a href="index.html" class="side-brand" tabindex="-1">SkillSwap</a>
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
      ${state.signedIn ? `<div class="side-account"><button class="button button-outline" type="button" id="logout">${icon("account")} Logout</button></div>` : ""}
    </aside>`;
  const toggle = document.querySelector("#menu-toggle");
  const panel = document.querySelector("#side-panel");
  const backdrop = document.querySelector("#drawer-backdrop");
  const support = shell.querySelector("#support-popup");
  const languageToggle = shell.querySelector(".language-toggle");
  const languagePopup = shell.querySelector("#language-popup");
  const setLanguageOpen = open => {
    languagePopup.hidden = !open;
    languageToggle.setAttribute("aria-expanded", String(open));
    if (open) languagePopup.querySelector('[aria-pressed="true"]').focus();
  };
  languageToggle.addEventListener("click", () => setLanguageOpen(languagePopup.hidden));
  languagePopup.addEventListener("click", event => {
    const language = event.target.closest("[data-language]")?.dataset.language;
    if (!Object.hasOwn(skillSwapLanguages, language)) return;
    const previousLanguage = state.language;
    state.language = language;
    if (saveState()) {
      localizeSkillSwap(language);
      languagePopup.querySelectorAll("[data-language]").forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.language === language));
      });
      languagePopup.querySelector('[role="status"]').textContent = "";
      setLanguageOpen(false);
      languageToggle.focus();
    } else {
      state.language = previousLanguage;
      languagePopup.querySelector('[role="status"]').textContent = "Could not save your language preference.";
    }
  });
  languagePopup.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    setLanguageOpen(false);
    languageToggle.focus();
  });
  languagePopup.addEventListener("focusout", event => {
    if (!languagePopup.parentElement.contains(event.relatedTarget)) setLanguageOpen(false);
  });
  let supportReturnFocus;
  let closeTimer;
  let homeKeyTimer;
  let contactKeyTimer;
  let contactKeyCount = 0;
  const homeCardKeys = {
    p: ["profile.html", "index.html?tab=in-progress"],
    r: ["profile.html", "index.html#recent-exchanges"],
  };
  const homeCardTimers = new Map();
  function setNavigationOpen(open) {
    const wasOpen = toggle.getAttribute("aria-expanded") === "true";
    clearTimeout(closeTimer);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("navigation-open", open);
    if (open) {
      panel.hidden = false;
      backdrop.hidden = false;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (toggle.getAttribute("aria-expanded") !== "true") return;
          panel.classList.add("is-open");
          backdrop.classList.add("is-open");
          if (!wasOpen) panel.focus({ preventScroll: true });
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
    if (!languagePopup.hidden && !languagePopup.parentElement.contains(event.target)) setLanguageOpen(false);
    if (!support.hidden && !support.contains(event.target)) support.hidden = true;
    if (!panel.hidden && !panel.contains(event.target) && !toggle.contains(event.target)) {
      setNavigationOpen(false);
    }
  });
  support.addEventListener("focusout", event => {
    if (!support.contains(event.relatedTarget)) support.hidden = true;
  });
  support.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    support.hidden = true;
    supportReturnFocus?.focus();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !panel.hidden) {
      setNavigationOpen(false);
      toggle.focus();
    }
  });
  document.querySelector("#logout")?.addEventListener("click", () => {
    state.signedIn = false;
    saveState();
    location.href = "login.html";
  });
  const searchForm = shell.querySelector(".header-search");
  const searchInput = searchForm.elements.topic;
  const searchSubmit = searchForm.querySelector('button[type="submit"]');
  const suggestions = searchForm.querySelector(".search-suggestions");
  updateNotificationBadge();
  const showSuggestions = () => {
    searchForm.style.setProperty("--search-length", Array.from(searchInput.value).length);
    const term = searchInput.value.trim().toLowerCase();
    const matches = getSkills().filter(skill => `${skill.title} ${skill.category}`.toLowerCase().includes(term)).slice(0, 5);
    suggestions.innerHTML = matches.map(skill => `<li><a href="${skillUrl(skill.id)}" translate="no">${escapeHtml(skill.title)}</a></li>`).join("") || "<li>No matching skills</li>";
    suggestions.hidden = false;
  };
  searchInput.addEventListener("focus", showSuggestions);
  searchInput.addEventListener("click", showSuggestions);
  searchInput.addEventListener("input", showSuggestions);
  let searchReturnFocus;
  const finishOpeningSearch = () => {
    if (!searchForm.classList.contains("is-opening")) return;
    searchForm.classList.remove("is-opening");
    searchInput.disabled = false;
    searchSubmit.disabled = false;
    searchInput.focus();
  };
  searchForm.addEventListener("animationend", event => {
    if (event.target === searchForm && event.animationName === "search-reveal") finishOpeningSearch();
  });
  const openSearch = () => {
    if (!searchForm.hidden) return;
    searchReturnFocus = document.activeElement;
    searchForm.style.setProperty("--search-length", Array.from(searchInput.value).length);
    searchInput.disabled = true;
    searchSubmit.disabled = true;
    searchForm.classList.add("is-opening");
    searchForm.hidden = false;
    searchForm.focus();
    if (getComputedStyle(searchForm).animationName === "none") finishOpeningSearch();
  };
  const closeSearch = () => {
    searchForm.hidden = true;
    searchForm.classList.remove("is-opening");
    suggestions.hidden = true;
  };
  searchForm.addEventListener("focusout", event => {
    if (!searchForm.contains(event.relatedTarget)) closeSearch();
  });
  searchForm.addEventListener("keydown", event => {
    if (event.key !== "Escape" || searchForm.hidden) return;
    event.preventDefault();
    event.stopPropagation();
    closeSearch();
    searchReturnFocus?.focus();
  });
  const account = shell.querySelector(".header-auth");
  const accountKeys = new Set();
  let pendingPopupKey;
  let accountReturnFocus;
  const finishAccountOpening = () => {
    if (account.hidden) return;
    account.classList.remove("is-opening");
  };
  const closeAccount = () => {
    account.hidden = true;
    account.classList.remove("is-opening");
  };
  const openAccount = () => {
    accountReturnFocus = document.activeElement;
    account.classList.add("is-opening");
    account.hidden = false;
    account.focus();
    if (getComputedStyle(account).animationName === "none") finishAccountOpening();
  };
  account.addEventListener("animationend", event => {
    if (event.target === account && event.animationName === "account-reveal") finishAccountOpening();
  });
  account.addEventListener("focusout", event => {
    if (!account.contains(event.relatedTarget)) closeAccount();
  });
  account.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    closeAccount();
    accountReturnFocus?.focus();
  });
  document.addEventListener("keyup", event => {
    const key = event.key.toLowerCase();
    accountKeys.delete(key);
    if (key !== pendingPopupKey) return;
    pendingPopupKey = undefined;
    setNavigationOpen(false);
    if (key === "l") openAccount();
    else openSearch();
  });
  window.addEventListener("blur", () => {
    accountKeys.clear();
    pendingPopupKey = undefined;
  });
  document.addEventListener("keydown", event => {
      if (event.defaultPrevented || event.repeat || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
      const key = event.key.toLowerCase();
      if (event.target.closest("input, textarea, select, [contenteditable]")) return;
      if (key === "g") {
        event.preventDefault();
        setNavigationOpen(false);
        setLanguageOpen(languagePopup.hidden);
        if (languagePopup.hidden) languageToggle.focus();
        return;
      }
      if (key === "c") {
        event.preventDefault();
        clearTimeout(contactKeyTimer);
        contactKeyCount += 1;
        if (contactKeyCount === 3) {
          contactKeyCount = 0;
          setNavigationOpen(false);
          if (support.hidden) {
            supportReturnFocus = document.activeElement;
            support.hidden = false;
            support.focus();
          }
        } else {
          contactKeyTimer = setTimeout(() => {
            location.href = contactKeyCount === 2 ? "contact.html" : "index.html?tab=matches";
            contactKeyCount = 0;
          }, 300);
        }
        return;
      }
      if (key === "h") {
        event.preventDefault();
        if (homeKeyTimer !== undefined) {
          clearTimeout(homeKeyTimer);
          homeKeyTimer = undefined;
          setNavigationOpen(true);
        } else {
          homeKeyTimer = setTimeout(() => {
            homeKeyTimer = undefined;
            if (current === "index" && !location.search && !location.hash) setNavigationOpen(false);
            else location.href = "index.html";
          }, 300);
        }
        return;
      }
      if (key === "l" || key === "s") {
        event.preventDefault();
        accountKeys.add(key);
        if (!account.hidden) {
          if (!account.classList.contains("is-opening") && accountKeys.size === 1) {
            location.href = key === "l" ? "login.html" : "signup.html";
          }
        } else if (accountKeys.size === 2) {
          pendingPopupKey = undefined;
          setNavigationOpen(false);
          openAccount();
        } else {
          pendingPopupKey = key;
        }
        return;
      }
      if (key === "/") {
        event.preventDefault();
        setNavigationOpen(false);
        openSearch();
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
      const destination = {
        a: "index.html?tab=activity", e: "index.html?tab=exchanges",
        m: "index.html?tab=my-skills", n: "messages.html?tab=notifications", o: "index.html",
        y: "index.html#recent-skills",
      }[key];
      if (destination) {
        event.preventDefault();
        location.href = destination;
      }
  });
}

function updateNotificationBadge() {
  const link = document.querySelector(".header-notifications");
  const badge = link.querySelector(".header-unread");
  const count = inbox.notifications.filter(([id]) => !state.read.includes(id)).length;
  badge.textContent = count;
  badge.hidden = count === 0;
  link.setAttribute("aria-label", count ? `Notifications, ${count} unread` : "Notifications");
}

const iconPaths = {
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
  return [...skills, ...state.shared];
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
    const directory = offered ? [...state.shared, ...skills] : getSkills();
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
      (!mine || Object.hasOwn(state.progress, course.id)) &&
      (level.value === "All Courses" || course.level === level.value));
    document.querySelector("#course-list").innerHTML = visible.map(course => {
      const skill = skills.find(item => item.id === course.id);
      return `<article class="screen-card course-card">
        <div class="course-art icon-${skill.color}">${skillIcon(skill)}</div>
        <p class="metadata">${course.level} · ${course.duration} · ${skill.lessons.length} lessons</p>
        <h2>${course.title}</h2><p>${skill.description}</p>
        <a class="button button-primary" href="${skillUrl(skill.id)}">${Object.hasOwn(state.progress, skill.id) ? "Continue Learning" : "View Course"}</a>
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
  const enrolled = Object.hasOwn(state.progress, id);
  const completed = state.progress[id] || [];
  const panes = {
    overview: `<h2>About This Skill</h2><p>${escapeHtml(skill.description)}</p>
      <h3>What You'll Learn</h3><ul>${skill.lessons.map(lesson => `<li>${escapeHtml(lesson)}</li>`).join("")}</ul>`,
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
          <button class="button button-outline" type="button" id="bookmark-skill" aria-pressed="${state.bookmarks.includes(id)}">${state.bookmarks.includes(id) ? "Bookmarked" : "Bookmark"}</button>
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
    const selected = !state.bookmarks.includes(id);
    state.bookmarks = selected ? [...state.bookmarks, id] : state.bookmarks.filter(item => item !== id);
    event.currentTarget.textContent = selected ? "Bookmarked" : "Bookmark";
    event.currentTarget.setAttribute("aria-pressed", String(selected));
    document.querySelector("#skill-status").textContent = persistedMessage(selected ? "Bookmark saved." : "Bookmark removed.");
  });
  document.querySelector("#start-skill").addEventListener("click", () => {
    if (!enrolled) state.progress = { ...state.progress, [id]: [] };
    const message = enrolled ? "" : persistedMessage("Skill added to your dashboard.");
    renderSkill("curriculum");
    document.querySelector("#skill-status").textContent = message;
    document.querySelector("[data-tab=curriculum]").focus();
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
    const next = input.checked ? [...completed, index] : completed.filter(item => item !== index);
    completed.splice(0, completed.length, ...next);
    document.querySelector("#skill-status").textContent = persistedMessage("Progress updated.");
  }));
}

function workspace(markup) {
  pageBody(`<div class="workspace-content">${markup}</div>`);
}

function statCards(items) {
  return `<div class="stat-grid">${items.map(([value, label]) => `<div class="stat-card"><strong>${value}</strong><span>${label}</span></div>`).join("")}</div>`;
}

function renderHome() {
  const tabs = [
    ["overview", "Overview", "category", "O"], ["my-skills", "My Skills", "bookmark", "M"],
    ["exchanges", "Exchanges", "trades", "E"], ["in-progress", "In Progress", "progress", "P + P"],
    ["activity", "Activity", "activity", "A"],
  ];
  const directTabs = ["bookmarks", "wallet", "matches"];
  const requestedTab = query.get("tab");
  const active = [...tabs.map(([id]) => id), ...directTabs].includes(requestedTab) ? requestedTab : "overview";
  const completed = Object.values(state.progress).reduce((sum, lessons) => sum + lessons.length, 0);
  const unread = inbox.notifications.filter(([id]) => !state.read.includes(id)).length;
  const metrics = [
    [state.shared.length, "Skills Offered", "users", "explore.html?view=offered"],
    [0, "Exchanges", "trades", "index.html?tab=exchanges", "E"],
    [0, "Rating", "star", "profile.html", "R"],
    [0, "Connections", "discover", "index.html?tab=matches", "C"],
    [unread, "Notifications", "bell", "messages.html?tab=notifications", "N"],
  ];
  const shared = [...state.shared].reverse();
  const inProgress = getSkills().filter(skill => Object.hasOwn(state.progress, skill.id) && state.progress[skill.id].length < skill.lessons.length);
  const bookmarks = getSkills().filter(skill => state.bookmarks.includes(skill.id));
  const matches = getSkills().filter(skill => !Object.hasOwn(state.progress, skill.id) && !shared.includes(skill)).slice(0, 4);
  const postButton = `<a href="teach.html" class="button button-primary">${icon("plus")} Post Skill</a>`;
  const badge = symbol => `<span class="metric-icon">${icon(symbol)}</span>`;
  const typed = label => `<span class="home-typed" style="--letters: ${Math.max(1, Array.from(label).length)}">${escapeHtml(label)}</span>`;
  const card = (title, symbol, body, action = "", id = "", shortcut = "") => `<section class="home-card"${id ? ` id="${id}" tabindex="-1" aria-labelledby="${id}-heading"` : ""}>
    <div class="home-card-heading"><h2${id ? ` id="${id}-heading"` : ""}>${badge(symbol)}${typed(title)}${shortcut ? keyHint(shortcut) : ""}</h2>${action}</div>${body}</section>`;
  const empty = (symbol, text, href, label) => `<div class="home-empty">
    ${icon(symbol)}<p>${text}</p><a href="${href}" class="button button-outline">${label}</a></div>`;
  const list = items => `<ul class="home-list">${items.map(skill => `<li>
    <a href="${skillUrl(skill.id)}"><strong>${escapeHtml(skill.title)}</strong><small>${escapeHtml(skill.category)}</small></a>
  </li>`).join("")}</ul>`;
  const recentSkills = card("Your Recent Skills", "users",
    shared.length ? `${list(shared.slice(0, 4))}<div class="actions">${postButton}</div>` : empty("users", "No skills posted yet.", "teach.html", "Post Your First Skill"),
    '<a href="teach.html" class="button home-card-pill">Add Skill</a>', "recent-skills", "Y");
  const exchanges = card("Recent Exchanges", "trades",
    empty("trades", "No exchanges yet.", "explore.html", "Explore Skills"),
    '<a href="index.html?tab=matches" class="button home-card-pill">Find Partners</a>', "recent-exchanges", "R + R");
  const sections = {
    overview: `<div class="home-grid">${recentSkills}${exchanges}</div>`,
    "my-skills": card("My Skills", "users", shared.length ? list(shared) : empty("users", "No skills posted yet.", "teach.html", "Post a Skill"), postButton),
    exchanges,
    "in-progress": card("In Progress", "progress", inProgress.length ? list(inProgress) : empty("progress", "No skills in progress yet.", "explore.html", "Explore Skills")),
    matches: card("Suggested Skills", "discover", matches.length ? list(matches) : empty("discover", "No new suggestions right now.", "explore.html", "Explore Skills")),
    activity: card("Learning Activity", "activity", `<div class="home-note"><p>${completed} lessons completed and ${shared.length} skills posted in this preview.</p>
      <a href="dashboard.html" class="button button-outline">View Learning Progress</a></div>`),
    bookmarks: card("Bookmarks", "bookmark", bookmarks.length ? list(bookmarks) : empty("bookmark", "Save a skill from its details page to find it here.", "explore.html", "Explore Skills")),
    wallet: card("Learning Wallet", "wallet", `<div class="home-note"><p class="points-total">${completed * 10} learning points</p>
      <p>Each completed lesson earns 10 points in this preview.</p></div>`),
  };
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

  content.innerHTML = `<div class="container page-body home-dashboard">
    <header class="home-intro">
      <h1>Welcome <span translate="no">${typed(state.profile.name)}</span></h1>
    </header>
    <section class="home-metrics" aria-label="Your SkillSwap summary">${metrics.map(([value, label, symbol, href, shortcut], index) =>
      `<a href="${href}" class="home-metric" style="--motion-order: ${index}"><span class="metric-copy">${typed(label)}<span class="metric-value"><strong${symbol === "star" ? ' class="rating-count" aria-label="0 ratings"' : ""}>${value}</strong>${shortcut ? keyHint(shortcut) : ""}</span></span>
        ${badge(symbol)}</a>`).join("")}</section>
    <nav class="home-tabs" aria-label="Home dashboard sections">${tabs.map(([id, label, symbol, shortcut], index) => {
      const href = id === "overview" ? "index.html" : `index.html?tab=${id}`;
      return `<a class="home-metric" style="--motion-order: ${metrics.length + index}" href="${href}"${active === id ? ' aria-current="page"' : ""}><span class="tab-copy">${typed(label)}${keyHint(shortcut)}</span>${badge(symbol)}</a>`;
    }).join("")}</nav>
    ${sections[active]}
    <footer class="home-footer" aria-label="About SkillSwap and social links">
      <div class="home-footer-about">
        <a href="index.html" class="home-footer-logo" aria-label="SkillSwap home"><img src="assets/skillswap-logo.jpeg" width="457" height="375" alt=""></a>
        <p><strong>SkillSwap</strong><span>Find skills to learn and share what you know.</span></p>
      </div>
      <nav class="home-social" aria-label="Social media">${socialLinks.map(([symbol, label, href], index) =>
        `<a class="social-link social-${symbol}" style="--social-order: ${socialLinks.length - 1 - index}" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${label} (opens in a new tab)">${icon(symbol)}</a>`).join("")}</nav>
    </footer>
  </div>`;
  if (["#recent-skills", "#recent-exchanges"].includes(location.hash)) {
    content.querySelector(location.hash)?.focus();
  }
}

function renderDashboard() {
  const enrolled = getSkills().filter(skill => Object.hasOwn(state.progress, skill.id));
  const total = enrolled.reduce((sum, skill) => sum + skill.lessons.length, 0);
  const done = enrolled.reduce((sum, skill) => sum + state.progress[skill.id].length, 0);
  const percentage = total ? Math.round(done / total * 100) : 0;
  const recommendation = skills.find(skill => skill.id === "next");
  workspace(`
    ${heading(`Welcome back, ${escapeHtml(state.profile.name)}!`, "Pick up where you left off or find a new course.")}
    ${statCards([[enrolled.length, "Enrolled Skills"], [state.shared.length, "Shared Skills"], [done, "Lessons Completed"], [`${percentage}%`, "Overall Progress"]])}
    <section class="screen-card"><div class="section-heading"><h2>My Learning Progress</h2><div class="section-links">
      <a href="courses.html?list=mine">My Courses</a><a href="courses.html">Browse Courses</a></div></div>
      ${enrolled.map(skill => {
        const progress = state.progress[skill.id].length;
        return `<div class="progress-row">
          <div><a href="${skillUrl(skill.id)}">${escapeHtml(skill.title)}</a><span>${progress} of ${skill.lessons.length} lessons</span></div>
          <progress value="${progress}" max="${skill.lessons.length}" aria-label="${escapeHtml(skill.title)} progress"></progress>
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
  content.querySelectorAll("[data-tab]").forEach(button => button.addEventListener("click", () => {
    const tab = button.dataset.tab;
    render(tab);
    content.querySelector(`[data-tab="${tab}"]`)?.focus();
  }));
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
      const previous = state.shared;
      state.shared = [...previous, { id, title, description, lessons, thumbnail, category: values.get("category"), icon: "✦", color: "purple" }];
      if (!saveState()) {
        state.shared = previous;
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
  workspace(`
    ${heading("Messages / Notifications", "Browse example conversations and learning updates.")}
    <section class="screen-card tab-card">
      <div class="tab-bar" aria-label="Inbox sections">${tabButtons(["messages", "notifications"], section)}</div>
      <div class="tab-content inbox-list">${inbox[section].map(([id, sender, message, time]) => {
        const read = state.read.includes(id);
        return `<details class="inbox-item" data-message="${id}">
          <summary><strong>${sender}</strong><span>${time}${read ? "" : '<span class="unread-mark"> · Unread</span>'}</span></summary>
          <p>${message}</p>
        </details>`;
      }).join("")}</div>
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
    </section>`);
  bindTabs(renderSettings);
  const form = document.querySelector("#settings-form");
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
    setStatus(form, persistedMessage("Changes saved."));
  });
}

function renderAuth() {
  const signingUp = current === "signup";
  const lamp = `<div class="login-scene">
    <div class="lamp-fixtures" aria-hidden="true">
      <span class="lamp-beam"></span><span class="lamp-pole"></span>
      <span class="lamp-base"></span><span class="lamp-shade"></span>
      <span class="lamp-dust"></span>
    </div>
    <button type="button" class="lamp-switch" id="lamp-switch" aria-label="Lamp light" aria-pressed="true">
      <span class="lamp-cord" aria-hidden="true"></span><span>Drag down to sign in</span>
    </button>
  </div>`;
  pageBody(`
    <div class="auth-layout screen-card${signingUp ? "" : " lamp-login"}">
      ${signingUp ? `<div class="auth-art"><strong>SkillSwap</strong><p>Learn · Share · Grow</p>
        <img src="assets/skill-swap-hero.webp" width="1200" height="800" alt="">
      </div>` : lamp}
      <form class="stacked-form auth-form" id="auth-form">
        ${heading(signingUp ? "Join SkillSwap" : "Welcome Back!", "Open a demo profile on this browser. Use example details.")}
        ${signingUp
          ? '<label>Name<input name="name" required maxlength="60" autocomplete="off"></label>'
          : '<label>Username (optional)<input name="name" maxlength="60" placeholder="Your display name" autocomplete="off"></label>'}
        <label>Email Address<input type="email" name="email" required maxlength="120" placeholder="you@example.com" autocomplete="off"></label>
        <label>Demo Password<input type="password" name="password" required minlength="6" autocomplete="off" aria-describedby="password-help"></label>
        <p id="password-help">Use a made-up password with at least six characters. The preview does not save it.</p>
        <button class="button button-primary" id="auth-submit" ${signingUp ? 'type="submit"' : 'type="button" aria-describedby="sign-in-help"'}>${signingUp ? "Create Demo Profile" : "Sign In"}</button>
        ${signingUp ? "" : '<p id="sign-in-help">Hover over Sign In for 3 seconds, or pull the lamp cord. On a keyboard, hold Space or Enter on Sign In.</p>'}
        <p role="status"></p>
        ${signingUp ? "" : '<div class="login-providers"><p>Social sign-in requires a connected account provider.</p><div><button class="button button-outline" type="button" disabled>Google</button><button class="button button-outline" type="button" disabled>GitHub</button></div></div>'}
        <p>${signingUp ? 'Already exploring? <a href="login.html">Login</a>' : 'New to SkillSwap? <a href="signup.html">Sign Up</a>'}</p>
      </form>
    </div>`);
  const form = document.querySelector("#auth-form");
  let submitted = false;
  const completeAuth = () => {
    if (submitted || !form.reportValidity()) return;
    const email = form.elements.email.value.trim();
    const suppliedName = form.elements.name.value.trim();
    const name = signingUp ? suppliedName : suppliedName || state.profile.name;
    if (!name) {
      setStatus(form, "Enter a name for your demo profile.");
      return;
    }
    const previousState = state;
    state = { ...state, profile: { ...state.profile, name, email }, signedIn: true };
    if (saveState()) {
      submitted = true;
      form.elements.password.value = "";
      location.href = signingUp ? "dashboard.html" : "index.html";
    } else {
      state = previousState;
      setStatus(form, "This browser could not save the demo session.");
    }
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
    const panel = lampSwitch.closest(".lamp-login");
    const toggleLamp = () => {
      const dimmed = panel.classList.toggle("lamp-dimmed");
      lampSwitch.setAttribute("aria-pressed", String(!dimmed));
    };
    let pull = null;
    let suppressClick = false;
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
      if (completed) {
        panel.classList.remove("lamp-dimmed");
        lampSwitch.setAttribute("aria-pressed", "true");
        clearHold();
        completeAuth();
      }
    });
    lampSwitch.addEventListener("lostpointercapture", resetPull);
    lampSwitch.addEventListener("click", event => {
      if (suppressClick && event.detail > 0) {
        suppressClick = false;
        return;
      }
      toggleLamp();
    });
    lampSwitch.closest(".login-scene").addEventListener("contextmenu", event => {
      event.preventDefault();
      toggleLamp();
    });
    let controlOnly = false;
    document.addEventListener("keydown", event => {
      if (event.repeat) return;
      controlOnly = event.key === "Control" && !event.altKey && !event.shiftKey && !event.metaKey;
      if (event.target.closest("input, textarea, select, [contenteditable]")) {
        controlOnly = false;
        return;
      }
      if (event.key === "ArrowRight" && !event.ctrlKey && !event.altKey && !event.shiftKey && !event.metaKey) toggleLamp();
    });
    document.addEventListener("keyup", event => {
      if (event.key !== "Control") return;
      if (controlOnly) toggleLamp();
      controlOnly = false;
    });
    window.addEventListener("blur", () => { controlOnly = false; });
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
  index: renderHome, explore: renderExplore, courses: renderCourses, dashboard: renderDashboard, skill: renderSkill,
  teach: renderTeach, profile: renderProfile, messages: renderMessages, settings: renderSettings,
  login: renderAuth, signup: renderAuth, contact: renderContact,
};
if (current === "index" && !state.signedIn && !location.search && !location.hash) {
  location.replace("login.html");
} else {
  renderHeader();
  renderers[current]?.();
  localizeSkillSwap(state.language);
}
