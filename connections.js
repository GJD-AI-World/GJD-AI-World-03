"use strict";

(() => {
  const names = [
    "Ch. Shiva Raj", "B. Manoj Kumar", "K. H. Janardan Padal", "V. Pundarikaksha",
    "M. Ramu", "A. Venkata Ramana", "K. Lokesh Kumar", "M. Johan", "T. Dhilip Kumar",
    "Ch. Nagendra", "M. Giri Prasad", "V. Buchi Raju", "M. H. Prasad", "K. Shivati",
    "T. Siva Kumar", "P. V. Ramesh", "S. Devi Charan", "P. Ram Babu", "V. Simhadri Babu",
    "M. S. Madhu Kumar", "G. Somesh Kumar", "T. Tirupati Kumar", "P. Sravan",
    "V. Santosh Kumar", "P. Ganesh", "G. Jaman Dora", "K. Balasubramanyam",
    "M. Varaprasad", "K. Krishna Babu", "K. Bhanu Prasad", "P. Deva Prathap", "S. Ganesh",
  ];
  const colors = ["#5ccab0", "#b1a4f5", "#f6c475", "#7dd6f5", "#faa9bb"];
  const page = document.querySelector(".connections-page");
  const list = page.querySelector(".connections-list");
  const viewport = page.querySelector(".connections-viewport");
  const track = page.querySelector(".connections-track");
  const nextProfiles = page.querySelector(".connections-next");
  const stage = page.querySelector(".connection-stage");
  const pair = stage.querySelector(".connection-pair");
  const partner = stage.querySelector(".connection-partner");
  const title = stage.querySelector("#match-title");
  const detail = stage.querySelector(".match-detail");
  const retry = stage.querySelector(".connection-retry");
  const confetti = stage.querySelector(".connection-confetti");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let selected;
  let pending;
  let attempts = 0;
  let rosterOffset = 0;

  const initials = name => name.split(/\s+/).filter(word => !word.endsWith("."))
    .slice(0, 2).map(word => word[0]).join("");

  list.innerHTML = names.map((name, index) => `
    <li><button class="connection-profile" type="button" data-profile="${index}" aria-pressed="false" aria-controls="connection-result">
      <span class="connection-avatar" style="--avatar-color: ${colors[index % colors.length]}" aria-hidden="true">${initials(name)}</span>
      <span class="connection-name" translate="no">${name}</span>
      <span class="connection-online">Online</span>
    </button></li>`).join("");

  const profiles = [...list.querySelectorAll(".connection-profile")];
  const repeat = list.cloneNode(true);
  repeat.setAttribute("aria-hidden", "true");
  const repeatedProfiles = [...repeat.querySelectorAll(".connection-profile")];
  repeatedProfiles.forEach(button => { button.tabIndex = -1; });
  track.append(repeat);

  const lastRosterOffset = () => Math.max(0, list.offsetHeight - viewport.clientHeight);
  const setRosterOffset = offset => {
    rosterOffset = offset;
    track.style.setProperty("--roster-offset", `${-offset}px`);
  };
  nextProfiles.addEventListener("click", () => {
    const lastOffset = lastRosterOffset();
    const step = Math.max(1, viewport.clientHeight - list.firstElementChild.offsetHeight);
    setRosterOffset(rosterOffset >= lastOffset ? 0 : Math.min(rosterOffset + step, lastOffset));
  });
  list.addEventListener("focusin", event => {
    const button = event.target;
    if (!button.matches(".connection-profile:focus-visible")) return;
    const row = button.closest("li");
    const offset = Math.min(row.offsetTop, lastRosterOffset());
    if (reducedMotion.matches) {
      setRosterOffset(offset);
      return;
    }
    const [slide] = track.getAnimations();
    if (slide) slide.currentTime = offset / list.offsetHeight * slide.effect.getTiming().duration;
  });

  function celebrate() {
    if (reducedMotion.matches) return;
    const particles = Array.from({ length: 48 }, (_, index) => {
      const particle = document.createElement("span");
      particle.style.setProperty("--piece-color", colors[index % colors.length]);
      particle.style.setProperty("--piece-x", `${(index * 37) % 100}%`);
      particle.style.setProperty("--piece-drift", `${(index * 29) % 200 - 100}px`);
      particle.style.setProperty("--piece-delay", `${(index * 47) % 600}ms`);
      return particle;
    });
    confetti.replaceChildren(...particles);
  }

  function match(button, isRetry = false) {
    clearTimeout(pending);
    confetti.replaceChildren();
    if (selected) {
      selected.setAttribute("aria-pressed", "false");
      repeatedProfiles[Number(selected.dataset.profile)].setAttribute("aria-pressed", "false");
    }
    selected = button;
    selected.setAttribute("aria-pressed", "true");

    const index = Number(selected.dataset.profile);
    repeatedProfiles[index].setAttribute("aria-pressed", "true");
    const name = names[index];
    partner.textContent = initials(name);
    partner.style.setProperty("--avatar-color", colors[index % colors.length]);
    pair.hidden = false;
    if (isRetry) selected.focus({ preventScroll: true });
    retry.hidden = true;
    stage.dataset.match = "pending";
    title.textContent = "Connecting…";
    detail.textContent = name;

    pending = setTimeout(() => {
      const succeeds = isRetry || ++attempts % 3 !== 0;
      stage.dataset.match = succeeds ? "success" : "failure";
      title.textContent = succeeds ? "Your match is successful!" : "Couldn’t connect";
      detail.textContent = succeeds ? `You matched with ${name} in the demo.` : `The demo couldn’t connect with ${name}. Try again.`;
      retry.hidden = succeeds;
      if (succeeds) celebrate();
    }, reducedMotion.matches ? 0 : 650);
  }

  track.addEventListener("click", event => {
    const button = event.target.closest("[data-profile]");
    if (button) match(profiles[Number(button.dataset.profile)]);
  });
  retry.addEventListener("click", () => match(selected, true));
})();
