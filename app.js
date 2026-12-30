/**
 * FreeKidApps.org Hub Controller
 * Loads the app catalog from apps.json and renders the featured spotlight,
 * multi-app grid, category filters, search, and accessible app details modal.
 */

const FALLBACK_CATALOG = {
  apps: [
    {
      id: "kaboom",
      name: "Kaboom",
      tagline: "A hilarious kids routine & timer dashboard with funny cartoon countdown buddies!",
      description:
        "Make daily routines fun! Kids set up Morning, Afternoon, and Evening tasks and watch goofy cartoon buddies — a fuse bomb in sneakers, splashing aqua tank, magma volcano, sleepy T-Rex, and practice buddies — react as time ticks down. Earn stars toward rewards, celebrate with confetti, and use it right in any web browser.",
      url: "https://kaboom.freekidapps.org",
      repoUrl: "https://github.com/ykmobile1234-coder/task-dashboard",
      image: "assets/kaboom-cover.jpg",
      imageAlt:
        "Comic illustration of Kaboom's fuse bomb in red sneakers alongside a green T-Rex, volcano, splashing aqua tank, and star alarm clock",
      category: "Routines & Timers",
      ages: "Ages 4–10",
      ctaLabel: "Open Kaboom",
      status: "live",
      featured: true,
      accent: "coral",
      highlights: [
        "Funny cartoon countdown & practice buddies",
        "Star jar, confetti celebrations & rewards shelf",
        "Optional Parent PIN lock — works right in your web browser",
      ],
    },
    {
      id: "gomoku",
      name: "Gomoku",
      tagline: "Classic Five in a Row strategy board game — play against the computer or a friend!",
      description:
        "Place black and white stones on a 15×15 wooden board and race to connect five in a row! Challenge the computer across Easy, Medium, and Hard levels or play 2-player local matches on the same device. Includes danger highlights when you need to defend, up to 3 undos per game, and saved win/loss scores right in your browser.",
      url: "https://gomoku.freekidapps.org",
      repoUrl: "https://github.com/ykmobile1234-coder/gomoku-game",
      image: "assets/gomoku-cover.jpg",
      imageAlt:
        "Comic illustration of a wooden Gomoku board with smiling black and white stones and a glowing winning line of five happy white stones celebrating with stars and confetti",
      category: "Board Games",
      ages: "Ages 6+",
      ctaLabel: "Play Gomoku",
      status: "live",
      featured: false,
      accent: "sky",
      highlights: [
        "1-Player vs Computer (Easy, Medium & Hard) or 2-Player Local",
        "Color-coded defense alerts for open-3 and 4-in-a-row threats",
        "Saved per-level win/loss scores and up to 3 undos per game",
      ],
    },
    {
      id: "mathgrade",
      name: "MathGrade",
      tagline: "Adaptive elementary math challenge for Grades 1–6 — with visual geometry and emailed reports!",
      description:
        "Discover where a student shines in elementary math! Pick a starting grade from Grade 1 to Grade 6 and answer 20 adaptive questions covering arithmetic, fractions, decimals, word problems, pre-algebra, and visual geometry diagrams. Difficulty adjusts quietly behind the scenes, and when finished you can view the skill breakdown on screen or email the report straight to a parent.",
      url: "https://mathgrade.freekidapps.org",
      image: "assets/mathgrade-cover.jpg",
      imageAlt:
        "Comic illustration of smiling math buddies — a golden star ruler, happy blue 3D cube, coral triangle in red sneakers, and floating plus, multiply, and fraction symbols celebrating with confetti",
      category: "Math & Learning",
      ages: "Ages 6–12",
      ctaLabel: "Open MathGrade",
      status: "live",
      featured: false,
      accent: "meadow",
      highlights: [
        "Adaptive Grades 1–6 questions with fresh numbers on every run",
        "Visual geometry diagrams for shapes, angles, area, and volume",
        "View your skill breakdown on screen or email the report",
      ],
    },
    {
      id: "speedmath",
      name: "Speed Math",
      tagline: "Beat the clock with quick math estimation — pick the closest answer before time runs out!",
      description:
        "Build number sense with fast, grade-matched estimation challenges for Grades 1–6. Each question offers four widely spaced choices, so kids learn to round, compare, and trust their instincts instead of calculating exactly. Pick a grade, set a 5–20 second timer, chase streaks, and review missed questions with friendly mental-math shortcuts.",
      url: "https://speedmath.freekidapps.org",
      image: "assets/speedmath-cover.jpg",
      imageAlt:
        "Comic illustration of a smiling stopwatch character in red sneakers running toward four colorful answer bubbles, with the green bubble glowing with a checkmark among floating math symbols and confetti",
      category: "Math & Learning",
      ages: "Ages 6–12",
      ctaLabel: "Play Speed Math",
      status: "live",
      featured: false,
      accent: "meadow",
      highlights: [
        "Grades 1–6 estimation questions with fresh numbers every round",
        "Adjustable 5–20 second timer with streaks and results summary",
        "Mental-math shortcuts after every question to build number sense",
      ],
    },
  ],
};

const state = {
  apps: [],
  activeCategory: "All",
  searchQuery: "",
};

const elements = {
  toolbar: document.getElementById("catalog-toolbar"),
  categoryFilters: document.getElementById("category-filters"),
  searchInput: document.getElementById("app-search"),
  featuredMount: document.getElementById("featured-app-mount"),
  appsGrid: document.getElementById("apps-grid"),
  dialog: document.getElementById("app-details-dialog"),
  dialogClose: document.getElementById("dialog-close-btn"),
  dialogImage: document.getElementById("dialog-image"),
  dialogTags: document.getElementById("dialog-tags"),
  dialogTitle: document.getElementById("dialog-title"),
  dialogUrlPill: document.getElementById("dialog-url-pill"),
  dialogDescription: document.getElementById("dialog-description"),
  dialogHighlights: document.getElementById("dialog-highlights"),
  dialogPlayBtn: document.getElementById("dialog-play-btn"),
  dialogRepoBtn: document.getElementById("dialog-repo-btn"),
};

function formatHost(url) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

function getButtonVariant(accent) {
  if (accent === "sky") return "btn--sky";
  if (accent === "meadow") return "btn--meadow";
  return "btn--primary";
}

function createCheckIcon() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.6");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M20 6 9 17l-5-5");
  svg.appendChild(path);
  return svg;
}

function createExternalArrowIcon() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.4");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const p1 = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p1.setAttribute("d", "M7 17 17 7");
  const p2 = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p2.setAttribute("d", "M7 7h10v10");
  svg.append(p1, p2);
  return svg;
}

function createTag(text, modifier) {
  const span = document.createElement("span");
  span.className = `tag tag--${modifier}`;
  span.textContent = text;
  return span;
}

function openAppDialog(app) {
  if (!elements.dialog) return;

  elements.dialogImage.src = app.image;
  elements.dialogImage.alt = app.imageAlt || `${app.name} artwork`;
  elements.dialogTitle.textContent = app.name;
  elements.dialogDescription.textContent = app.description || app.tagline;

  elements.dialogUrlPill.textContent = formatHost(app.url);
  elements.dialogUrlPill.href = app.url;

  elements.dialogTags.replaceChildren();
  if (app.category) elements.dialogTags.appendChild(createTag(app.category, "category"));
  if (app.ages) elements.dialogTags.appendChild(createTag(app.ages, "age"));

  elements.dialogHighlights.replaceChildren();
  (app.highlights || []).forEach((item) => {
    const li = document.createElement("li");
    li.append(createCheckIcon(), document.createTextNode(item));
    elements.dialogHighlights.appendChild(li);
  });

  elements.dialogPlayBtn.href = app.url;
  elements.dialogPlayBtn.className = `btn ${getButtonVariant(app.accent)}`;
  elements.dialogPlayBtn.replaceChildren(
    document.createTextNode(app.ctaLabel || `Open ${app.name}`),
    createExternalArrowIcon()
  );

  if (app.repoUrl) {
    elements.dialogRepoBtn.href = app.repoUrl;
    elements.dialogRepoBtn.hidden = false;
  } else {
    elements.dialogRepoBtn.hidden = true;
  }

  elements.dialog.showModal();
}

function createAppCard(app, index = 0) {
  const article = document.createElement("article");
  article.className = "app-card";
  article.id = `app-card-${app.id}`;

  const media = document.createElement("div");
  media.className = "app-card-media";
  const img = document.createElement("img");
  img.src = app.image;
  img.alt = app.imageAlt || `${app.name} cover illustration`;
  img.loading = index < 2 ? "eager" : "lazy";
  media.appendChild(img);

  const body = document.createElement("div");
  body.className = "app-card-body";

  const tags = document.createElement("div");
  tags.className = "tag-row";
  if (app.category) tags.appendChild(createTag(app.category, "category"));
  if (app.ages) tags.appendChild(createTag(app.ages, "age"));

  const title = document.createElement("h3");
  title.className = "app-card-title";
  title.textContent = app.name;

  const domainLink = document.createElement("a");
  domainLink.className = "app-card-domain";
  domainLink.href = app.url;
  domainLink.target = "_blank";
  domainLink.rel = "noopener noreferrer";
  domainLink.textContent = formatHost(app.url);

  const desc = document.createElement("p");
  desc.className = "app-card-desc";
  desc.textContent = app.tagline || app.description;

  const highlights = document.createElement("ul");
  highlights.className = "highlight-list app-card-highlights";
  (app.highlights || []).forEach((item) => {
    const li = document.createElement("li");
    li.append(createCheckIcon(), document.createTextNode(item));
    highlights.appendChild(li);
  });

  const footer = document.createElement("div");
  footer.className = "app-card-footer";

  const openLink = document.createElement("a");
  openLink.id = `open-${app.id}-btn`;
  openLink.className = `btn ${getButtonVariant(app.accent)} btn--sm`;
  openLink.href = app.url;
  openLink.target = "_blank";
  openLink.rel = "noopener noreferrer";
  openLink.append(
    document.createTextNode(app.ctaLabel || `Open ${app.name}`),
    createExternalArrowIcon()
  );

  const infoBtn = document.createElement("button");
  infoBtn.type = "button";
  infoBtn.id = `details-${app.id}-btn`;
  infoBtn.className = "btn btn--secondary btn--sm";
  infoBtn.textContent = "App Details";
  infoBtn.addEventListener("click", () => openAppDialog(app));

  footer.append(openLink, infoBtn);
  body.append(tags, title, domainLink, desc, highlights, footer);
  article.append(media, body);
  return article;
}

function renderFilters() {
  const categories = ["All", ...new Set(state.apps.map((a) => a.category).filter(Boolean))];
  const shouldShowToolbar = state.apps.length > 1;
  elements.toolbar.hidden = !shouldShowToolbar;

  if (!shouldShowToolbar) return;

  elements.categoryFilters.replaceChildren();
  categories.forEach((category) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-pill";
    btn.textContent = category;
    btn.setAttribute("aria-pressed", String(state.activeCategory === category));
    btn.addEventListener("click", () => {
      state.activeCategory = category;
      renderFilters();
      renderCatalog();
    });
    elements.categoryFilters.appendChild(btn);
  });
}

function renderCatalog() {
  const query = state.searchQuery.trim().toLowerCase();

  const filtered = state.apps.filter((app) => {
    const matchesCategory =
      state.activeCategory === "All" || app.category === state.activeCategory;
    const haystack = `${app.name} ${app.tagline} ${app.description} ${app.category} ${app.ages}`.toLowerCase();
    const matchesSearch = !query || haystack.includes(query);
    return matchesCategory && matchesSearch;
  });

  elements.featuredMount.replaceChildren();
  elements.appsGrid.replaceChildren();

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const h3 = document.createElement("h3");
    h3.textContent = "No matching apps found";
    const p = document.createElement("p");
    p.textContent = "Try clearing your search or choosing another category.";
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "btn btn--secondary btn--sm";
    resetBtn.textContent = "Show All Apps";
    resetBtn.addEventListener("click", () => {
      state.activeCategory = "All";
      state.searchQuery = "";
      elements.searchInput.value = "";
      renderFilters();
      renderCatalog();
    });
    empty.append(h3, p, resetBtn);
    elements.featuredMount.appendChild(empty);
    return;
  }

  elements.appsGrid.classList.toggle("apps-grid--two", state.apps.length <= 2);

  filtered.forEach((app, index) => {
    elements.appsGrid.appendChild(createAppCard(app, index));
  });
}

function setupDialog() {
  if (!elements.dialog) return;

  elements.dialogClose?.addEventListener("click", () => {
    elements.dialog.close();
  });

  elements.dialog.addEventListener("click", (event) => {
    if (event.target === elements.dialog) {
      elements.dialog.close();
    }
  });
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below handles restricted contexts or permissions
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);
  return copied;
}

function applyFeedbackEmail(feedbackEmail) {
  const email = feedbackEmail || "feedback@freekidapps.org";
  const encodedEmail = encodeURIComponent(email);
  const subject = encodeURIComponent("FreeKidApps.org Feedback");

  const feedbackEmailText = document.getElementById("feedback-email-text");
  const gmailLink = document.getElementById("feedback-gmail-link");
  const outlookLink = document.getElementById("feedback-outlook-link");

  if (feedbackEmailText) feedbackEmailText.textContent = email;
  if (gmailLink) {
    gmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedEmail}&su=${subject}`;
  }
  if (outlookLink) {
    outlookLink.href = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodedEmail}&subject=${subject}`;
  }

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.dataset.copyEmail = email;
  });
}

function setupFeedback(feedbackEmail) {
  applyFeedbackEmail(feedbackEmail);

  const feedbackDialog = document.getElementById("feedback-dialog");
  const feedbackCloseBtn = document.getElementById("feedback-dialog-close-btn");

  if (feedbackDialog) {
    document.querySelectorAll("[data-open-feedback]").forEach((btn) => {
      btn.addEventListener("click", () => {
        feedbackDialog.showModal();
      });
    });

    feedbackCloseBtn?.addEventListener("click", () => {
      feedbackDialog.close();
    });

    feedbackDialog.addEventListener("click", (event) => {
      if (event.target === feedbackDialog) {
        feedbackDialog.close();
      }
    });
  }

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    if (!btn.dataset.originalLabel) {
      btn.dataset.originalLabel = btn.textContent.trim();
    }
    let resetTimer;
    btn.addEventListener("click", async () => {
      const ok = await copyTextToClipboard(btn.dataset.copyEmail);
      if (!ok) return;
      btn.textContent = "Copied!";
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        btn.textContent = btn.dataset.originalLabel;
      }, 2200);
    });
  });
}

async function init() {
  setupDialog();
  setupFeedback("feedback@freekidapps.org");

  elements.searchInput?.addEventListener("input", (event) => {
    state.searchQuery = event.target.value;
    renderCatalog();
  });

  try {
    const response = await fetch("./apps.json", { cache: "no-cache" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    state.apps = (data.apps || []).filter((app) => app.status !== "hidden");
    if (data.site?.feedbackEmail) {
      applyFeedbackEmail(data.site.feedbackEmail);
    }
  } catch {
    state.apps = FALLBACK_CATALOG.apps;
  }

  renderFilters();
  renderCatalog();
}

init();
