// pulls the content model loaded by data.js.
const { projects, categories, designGallery = [], designGalleryGroups = [], designCollageSeries = [] } = window.PORTFOLIO_DATA;

const categoryPageMap = {
  software: "software.html",
  game: "games.html",
  design: "design.html",
  production: "production.html"
};

const featuredProjectSlugs = [
  "parcel-guard",
  "deer-population-monitoring",
  "earthline-protocol",
  "accessible-food-customization",
  "pacn-pamana"
];

const featuredDesign = {
  title: "Design & photography",
  category: "design",
  year: "2023–2026",
  url: "design.html",
  summary: "I make editorial posters, photograph people and places, and build motion graphics for events and esports broadcasts."
};

// Curated links keep each process timeline tied to its real screenshots, clips, or demo.
const progressEvidence = {
  "parcel-guard": [
    { stage: "Baseline", title: "Baseline Webots walkthrough" },
    { stage: "Iteration", title: "From delivery authorization to incident recovery" }
  ],
  "deer-population-monitoring": [
    { stage: "Recognition baseline", title: "Early survey frame" },
    { stage: "Offline follow-up", title: "RGB and thermal survey replay" }
  ],
  "accessible-food-customization": [
    { stage: "Customer choices", title: "Choose an allowed modification" },
    { stage: "Kitchen handoff", title: "Review a replacement before it applies" }
  ],
  "photo-diary": [
    { stage: "Original class build", title: "Original login direction" },
    { stage: "2026 refresh", title: "Brand-led entry screen" },
    { stage: "2026 refresh", title: "Map as the main archive" }
  ],
  playtestiq: [
    { stage: "Current prototype", title: "First analytics dashboard" }
  ],
  "web-server-client": [
    { stage: "VM evidence", title: "VM setup and routing output" },
    { stage: "Protocol replay", title: "Interactive terminal demo", href: "#demo" }
  ],
  "glorgos-microplastics-mine": [
    { stage: "Development clip", title: "Early development clip" },
    { stage: "QA workflow", title: "QA tracker as production memory" },
    { stage: "Public release", title: "Official USC Games Expo 2026 trailer" }
  ],
  neuromancer: [
    { stage: "Integrated game", title: "Single-room management interface" },
    { stage: "Public build", title: "Fall 2025 official trailer" }
  ],
  "scythe-of-sidereal": [
    { stage: "Character motion", title: "Run" },
    { stage: "Combat response", title: "Roll" },
    { stage: "Release candidate", title: "Release candidate trailer" }
  ],
  "cafe-noir": [
    { stage: "Entry flow", title: "Cafe facade as main menu" },
    { stage: "Playable loop", title: "Cafe-centered town exploration" }
  ],
  "open-your-browser": [
    { stage: "Systems demo", title: "Game logic + pause demo" },
    { stage: "Public build", title: "Official trailer" },
    { stage: "Final sequence", title: "Portfolio panic as boss fight" }
  ],
  "earthline-protocol": [
    { stage: "Interface work", title: "Build menu panel" },
    { stage: "Tower animation", title: "Barricading Beaver" },
    { stage: "Tower animation", title: "Saltwater Purifier" }
  ],
  "qbert-engine-final": [
    { stage: "Playable capture", title: "Q*bert engine gameplay recording" }
  ],
  "yokai-paradox": [
    { stage: "Week 12 · prototype", title: "First physical build" },
    { stage: "Week 13 · playtest", title: "Watching players learn the rules" },
    { stage: "Week 14 · components", title: "Character cards and identity" },
    { stage: "Final iteration", title: "Playable final prototype" }
  ],
  "hansel-vs-gretel": [
    { stage: "Playtest 01", title: "First iteration data" },
    { stage: "Playtest 02", title: "Second iteration data" },
    { stage: "Revision notes", title: "Second playtest revisions" }
  ],
  "race-against-thieves-up-the-river": [
    { stage: "Draft", title: "Early mechanics sketch" },
    { stage: "Class playtest", title: "Observing the tension gap" },
    { stage: "External test", title: "Testing revised mechanics" }
  ],
  "pacn-pamana": [
    { stage: "Season prelude", title: "Watch PACF prelude", href: "https://youtu.be/WH2e4sWeCoQ?si=sHNkvURPjmc5iLdB" },
    { stage: "Production artifact", title: "PACN program cover" },
    { stage: "Public show", title: "Watch PACN: Pamana", href: "https://youtu.be/O_1Z_HDG8jw?si=DwZxqo0nEl9It2mw" }
  ],
  "pacn-pagkakaisa": [
    { stage: "Writing artifact", title: "Full Pagkakaisa script PDF", href: "assets/pacn/docs/pagkakaisa-full-script.pdf" },
    { stage: "Public show", title: "Watch PACN: Pagkakaisa", href: "https://youtu.be/tZUCbq2vEcY?si=45LiQCp6Q_IRvOfL" }
  ]
};

function evidenceAnchorId(project, title) {
  const key = String(title).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `evidence-${project.slug}-${key}`;
}

function processEvidenceMarkup(project) {
  const items = progressEvidence[project.slug] || [];
  if (!items.length) return "";
  return `
    <div class="process-evidence">
      <h3>Visual checkpoints</h3>
      <p>Jump to a photo, clip, diagram, or demo from the process. The steps above also cover work I didn’t capture on screen.</p>
      <ol class="process-evidence-list">
        ${items.map((item) => `
          <li>
            <span class="section-kicker">${escapeHtml(item.stage)}</span>
            <a href="${escapeHtml(item.href || `#${evidenceAnchorId(project, item.title)}`)}">${escapeHtml(item.title)} <span aria-hidden="true">${item.href && !item.href.startsWith("#") ? "↗" : "↘"}</span></a>
          </li>
        `).join("")}
      </ol>
    </div>
  `;
}

// resolves an archive key into a local page link.
function categoryUrl(category) {
  return categoryPageMap[category] || "index.html";
}

function projectsFromSlugs(slugs) {
  return slugs.map((slug) => projects.find((project) => project.slug === slug)).filter(Boolean);
}

function hasRealImage(src = "") {
  return Boolean(src);
}

function visibleScreensFor(project) {
  return (Array.isArray(project.screens) ? project.screens : [])
    .filter((screen) => hasRealImage(screen.image));
}

// escapes user-facing content before injecting template html.
function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// builds a deep link to the shared project detail page.
function projectUrl(project) {
  return `project.html?project=${encodeURIComponent(project.slug)}`;
}

// Silent motion-graphics trailers combine project captures, recordings, and diagrams.
const softwarePreviews = {
  "parcel-guard": "parcel-guard",
  "deer-population-monitoring": "deer-survey",
  "accessible-food-customization": "picknic",
  "photo-diary": "photo-diary",
  "playtestiq": "playtestiq",
  "web-server-client": "routing-lab"
};

function projectPreview(project) {
  const software = softwarePreviews[project.slug];
  if (software) {
    const base = "assets/software-previews/";
    return { poster: base + software + ".webp?v=studio", video: base + software + "-trailer.mp4?v=studio", duration: 12, trailer: true };
  }
  const video = project.media?.trailers?.[0] || project.media?.trailer;
  if (!video?.src || !project.coverImage) return null;
  return { poster: video.poster || project.coverImage, video: video.src, label: "Project recording" };
}

function previewStage(project) {
  const preview = projectPreview(project);
  if (!preview) return "";
  return `
    <div class="preview-stage${preview.trailer ? " preview-stage--trailer" : ""}" data-preview-stage aria-hidden="true">
      <div class="preview-window">
        <div class="preview-bar">
          <span class="preview-dots"><i></i><i></i><i></i></span>
          <span class="preview-bar-label">${escapeHtml(preview.label)}</span>
          <span class="preview-indicator"><i></i> Preview</span>
        </div>
        <div class="preview-screen">
          <img class="preview-poster" src="${escapeHtml(preview.poster)}" alt="" loading="lazy" decoding="async">
          ${preview.motion ? `<img class="preview-animation" data-preview-animation="${escapeHtml(preview.motion)}" alt="" decoding="async">` : ""}
          ${preview.video ? `<video data-preview-video="${escapeHtml(preview.video)}" data-preview-start="${Number(preview.start) || 0}" data-preview-duration="${Number(preview.duration) || 8}" muted playsinline preload="none" tabindex="-1"></video>` : ""}
        </div>
      </div>
    </div>
  `;
}

// Renders the editorial preview used on home and archive pages.
function projectCard(project) {
  const isCollection = Boolean(project.url);
  const url = project.url || projectUrl(project);
  const format = project.coverFormat === "poster" ? " project-visual--poster" : "";
  const preview = projectPreview(project);

  return `
    <a class="project-card" data-project-category="${escapeHtml(project.category)}" href="${escapeHtml(url)}" aria-label="${isCollection ? "Browse" : "View case study:"} ${escapeHtml(project.title)}">
      <div class="project-card-meta">
        <span>${escapeHtml(categories[project.category].shortLabel)}</span>
        <span>${escapeHtml(project.year)}</span>
      </div>
      <div class="project-visual${format}${preview ? " project-visual--preview" : ""}">
        ${preview ? previewStage(project) : project.coverImage ? `
          <img src="${escapeHtml(project.coverImage)}" alt="${escapeHtml(project.coverAlt || project.title)}" loading="lazy" decoding="async">
        ` : ""}
      </div>
      <div class="project-info">
        <h3>${escapeHtml(project.title)}</h3>
        <span class="project-card-arrow" aria-hidden="true">↗</span>
        ${project.role ? `<p class="project-role"><span>Role</span> ${escapeHtml(project.role)}</p>` : ""}
        <p>${escapeHtml(project.summary)}</p>
        ${project.cardNote ? `<p class="project-card-tools">${escapeHtml(project.cardNote)}</p>` : ""}
      </div>
    </a>
  `;
}

// avoids unsupported video type hints for quicktime files.
function videoSourceTypeAttribute(item) {
  if (!item.mime || item.mime === "video/quicktime") return "";
  return ` type="${escapeHtml(item.mime)}"`;
}

// reserves still-image proportions before lazy media finishes loading.
function imageDimensionAttributes(item) {
  const width = Number(item.width);
  const height = Number(item.height);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return "";
  return ` width="${width}" height="${height}"`;
}

// stores media metadata on triggers so one lightbox can open any media item.
function mediaLightboxAttributes(item = {}, fallbackTag = "Media") {
  const type = item.type || (String(item.src || item.image || "").match(/\.(mp4|mov|m4v|webm)$/i) ? "video" : "image");
  const src = item.src || item.image || "";
  const title = item.title || item.label || "Media";
  const attrs = [
    `data-lightbox-src="${escapeHtml(src)}"`,
    `data-lightbox-type="${escapeHtml(type)}"`,
    `data-lightbox-title="${escapeHtml(title)}"`,
    `data-lightbox-tag="${escapeHtml(item.eyebrow || item.tag || fallbackTag)}"`,
    `data-lightbox-alt="${escapeHtml(item.alt || title)}"`
  ];
  if (item.poster) attrs.push(`data-lightbox-poster="${escapeHtml(item.poster)}"`);
  if (item.body) attrs.push(`data-lightbox-body="${escapeHtml(item.body)}"`);
  if (item.transcript?.length) attrs.push(`data-lightbox-transcript="${escapeHtml(JSON.stringify(item.transcript))}"`);
  return attrs.join(" ");
}

function videoTranscriptMarkup(lines) {
  if (!lines?.length) return "";
  return `
    <details class="video-transcript">
      <summary>Read the video transcript</summary>
      <ol>${lines.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ol>
    </details>
  `;
}

function galleryDescription(item) {
  return item.alt || item.body || (item.type === "video" ? "Gallery video" : "Gallery image");
}

function designVideoCard(item, index) {
  const description = galleryDescription(item);
  return `
    <article class="design-gallery-piece">
      <div class="design-video-window">
        <video controls playsinline preload="none" aria-label="${escapeHtml(description)}"${item.poster ? ` poster="${escapeHtml(item.poster)}"` : ""}>
          <source src="${escapeHtml(item.src)}"${videoSourceTypeAttribute(item)}>
          <a href="${escapeHtml(item.src)}">Open video</a>
        </video>
      </div>
      <button class="text-link gallery-lightbox-trigger" type="button" data-gallery-index="${index}" aria-label="Enlarge video. ${escapeHtml(description)}">Enlarge video <span aria-hidden="true">↗</span></button>
    </article>
  `;
}

function designGalleryPiece({ item, index }) {
  if (item.type === "video") return designVideoCard(item, index);
  const description = galleryDescription(item);
  if (item.type === "file") {
    return `
      <article class="design-gallery-piece">
        <a class="gallery-source-link" href="${escapeHtml(item.src)}" aria-label="Download source file. ${escapeHtml(description)}" download>
          <strong>Download source file <span aria-hidden="true">↓</span></strong>
        </a>
      </article>
    `;
  }

  return `
    <article class="design-gallery-piece">
      <button class="gallery-open gallery-lightbox-trigger" type="button" data-gallery-index="${index}" aria-label="Enlarge image. ${escapeHtml(description)}">
        <img src="${escapeHtml(item.preview || item.src)}" alt="${escapeHtml(description)}"${imageDimensionAttributes(item)} loading="lazy" decoding="async">
        <span class="media-action-label" aria-hidden="true">Enlarge ↗</span>
      </button>
    </article>
  `;
}

function collageSeriesOrder(a, b) {
  return (a.page || 0) - (b.page || 0);
}

function collageSeriesMarkup(series, entries) {
  const spreads = entries.filter(({ item }) => item.series === series.key)
    .sort((a, b) => collageSeriesOrder(a.item, b.item));
  if (!spreads.length) return "";

  return `
    <section class="collage-series" id="collage-${escapeHtml(series.key)}" aria-labelledby="collage-title-${escapeHtml(series.key)}">
      <div class="collage-series-header">
        <h4 id="collage-title-${escapeHtml(series.key)}">${escapeHtml(series.label)}</h4>
        <p>${escapeHtml(series.intro)}</p>
      </div>
      <div class="collage-spreads" data-spread-count="${spreads.length}">
        ${spreads.map(designGalleryPiece).join("")}
      </div>
    </section>
  `;
}

function designGalleryGroupMarkup(group, entries) {
  const collection = designCollageSeries.filter(({ key }) => entries.some(({ item }) => item.series === key));
  const seriesKeys = new Set(collection.map(({ key }) => key));
  const individualPieces = entries.filter(({ item }) => !seriesKeys.has(item.series));
  return `
    <section class="design-gallery-group" id="design-group-${escapeHtml(group.key)}" aria-labelledby="gallery-title-${escapeHtml(group.key)}">
      <div class="design-gallery-group-heading">
        <h3 id="gallery-title-${escapeHtml(group.key)}">${escapeHtml(group.label)}</h3>
        <p>${escapeHtml(group.intro)}</p>
      </div>
      ${collection.length ? `
        <nav class="collage-series-nav" aria-label="Collage series">
          ${collection.map(({ key, label }) => `<a href="#collage-${escapeHtml(key)}">${escapeHtml(label)} <span aria-hidden="true">↓</span></a>`).join("")}
        </nav>
      ` : ""}
      ${collection.map((series) => collageSeriesMarkup(series, entries)).join("")}
      ${individualPieces.length ? `
        <div class="design-gallery-grid">
          ${individualPieces.map(designGalleryPiece).join("")}
        </div>
      ` : ""}
    </section>
  `;
}

function renderDesignGallery() {
  const container = document.querySelector("[data-render-design-gallery]");
  if (!container) return;

  const indexedItems = designGallery.map((item, index) => ({ item, index }));
  const groups = designGalleryGroups.map((group) => ({
    ...group,
    entries: indexedItems.filter(({ item }) => item.group === group.key)
  })).filter((group) => group.entries.length);
  const groupedKeys = new Set(groups.map((group) => group.key));
  const ungrouped = indexedItems.filter(({ item }) => !groupedKeys.has(item.group));
  if (ungrouped.length) {
    groups.push({ key: "misc", label: "Other work", intro: "", entries: ungrouped });
  }

  container.setAttribute("aria-labelledby", "design-gallery-title");
  container.innerHTML = `
    <div class="section">
      <div class="section-heading">
        <h2 id="design-gallery-title">Design gallery</h2>
        <div class="gallery-tone">
          <span>Preview tones</span>
          <div class="project-options" role="group" aria-label="Gallery preview tones">
            <button type="button" aria-pressed="true" aria-controls="design-gallery-groups" data-gallery-tone="original">Original</button>
            <button type="button" aria-pressed="false" aria-controls="design-gallery-groups" data-gallery-tone="mono">Black &amp; white</button>
          </div>
        </div>
      </div>
      <nav class="design-gallery-jump" aria-label="Design gallery groups">
        ${groups.map(({ key, label }) => `<a href="#design-group-${escapeHtml(key)}">${escapeHtml(label)}</a>`).join("")}
      </nav>
      <div id="design-gallery-groups">${groups.map((group) => designGalleryGroupMarkup(group, group.entries)).join("")}</div>
    </div>
  `;

  const tones = container.querySelector(".gallery-tone .project-options");
  tones.addEventListener("click", (event) => {
    const button = event.target.closest("[data-gallery-tone]");
    if (!button) return;
    updatePressedGroup(tones, button);
    container.classList.toggle("design-wall--mono", button.dataset.galleryTone === "mono");
  });
}

function lightboxMediaMarkup(item, isGallery) {
  if (item.type === "video") {
    const label = isGallery ? galleryDescription(item) : item.title;
    return `
      <video controls playsinline aria-label="${escapeHtml(label)}"${item.poster ? ` poster="${escapeHtml(item.poster)}"` : ""}>
        <source src="${escapeHtml(item.src)}"${videoSourceTypeAttribute(item)}>
        <a href="${escapeHtml(item.src)}">Open video</a>
      </video>
    `;
  }

  const alt = isGallery ? galleryDescription(item) : item.alt || item.title;
  return `<img src="${escapeHtml(item.src)}" alt="${escapeHtml(alt)}">`;
}

function ensureDesignLightbox() {
  const existing = document.querySelector("[data-design-lightbox]");
  if (existing) return existing;

  document.body.insertAdjacentHTML("beforeend", `
    <div class="design-lightbox" data-design-lightbox aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
      <button class="design-lightbox-backdrop" type="button" data-lightbox-close tabindex="-1" aria-label="Close media viewer"></button>
      <div class="design-lightbox-panel" role="document">
        <button class="design-lightbox-close" type="button" data-lightbox-close aria-label="Close media viewer">×</button>
        <div class="design-lightbox-media" data-lightbox-media></div>
        <div class="design-lightbox-copy">
          <p class="section-kicker" data-lightbox-tag></p>
          <h3 id="lightbox-title" data-lightbox-title></h3>
          <p data-lightbox-body></p>
          <div data-video-transcript></div>
          <div class="gallery-viewer-controls" data-gallery-viewer-controls hidden>
            <p class="gallery-viewer-position" id="gallery-viewer-position" data-gallery-position role="status" aria-atomic="true"></p>
            <div class="gallery-viewer-actions">
              <button class="button" type="button" data-gallery-step="-1"><span aria-hidden="true">←</span> Previous</button>
              <button class="button" type="button" data-gallery-step="1">Next <span aria-hidden="true">→</span></button>
              <button class="button" type="button" data-gallery-zoom>Zoom in</button>
            </div>
            <p class="gallery-zoom-hint" data-gallery-zoom-hint hidden>Scroll to explore the spread.</p>
          </div>
        </div>
      </div>
    </div>
  `);

  return document.querySelector("[data-design-lightbox]");
}

let lightboxReturnFocus = null;
let galleryNavigation = null;

function setGalleryZoom(lightbox, zoomed) {
  const media = lightbox.querySelector("[data-lightbox-media]");
  const button = lightbox.querySelector("[data-gallery-zoom]");
  media.classList.toggle("is-zoomed", zoomed);
  button.textContent = zoomed ? "Fit spread" : "Zoom in";
  lightbox.querySelector("[data-gallery-zoom-hint]").hidden = !zoomed;
  media.scrollTo(0, 0);
  if (zoomed) {
    media.tabIndex = 0;
    media.setAttribute("role", "region");
    media.setAttribute("aria-label", "Zoomed collage. Use the arrow keys to scroll.");
    media.focus({ preventScroll: true });
  } else {
    media.removeAttribute("tabindex");
    media.removeAttribute("role");
    media.removeAttribute("aria-label");
  }
}

function renderLightboxItem(lightbox, item, tag) {
  const isGallery = Boolean(galleryNavigation);
  lightbox.classList.toggle("is-gallery-viewer", isGallery);
  if (isGallery) lightbox.setAttribute("aria-describedby", "gallery-viewer-position");
  else lightbox.removeAttribute("aria-describedby");
  const media = lightbox.querySelector("[data-lightbox-media]");
  media.innerHTML = lightboxMediaMarkup(item, isGallery);
  setGalleryZoom(lightbox, false);

  const title = lightbox.querySelector("[data-lightbox-title]");
  title.classList.toggle("visually-hidden", isGallery);
  title.textContent = isGallery ? "Gallery viewer" : item.title;
  lightbox.querySelector("[data-lightbox-tag]").textContent = isGallery ? "" : tag;
  lightbox.querySelector("[data-lightbox-body]").textContent = isGallery ? "" : item.body || "";
  lightbox.querySelector("[data-video-transcript]").innerHTML = videoTranscriptMarkup(item.transcript);

  const controls = lightbox.querySelector("[data-gallery-viewer-controls]");
  controls.hidden = !isGallery;
  if (!galleryNavigation) return;

  const { label, position, items } = galleryNavigation;
  const sequence = items.length > 1 ? `${position + 1} of ${items.length}` : "";
  const counter = controls.querySelector("[data-gallery-position]");
  counter.textContent = [label, sequence].filter(Boolean).join(" · ");
  controls.querySelectorAll("[data-gallery-step]").forEach((button) => {
    const target = position + Number(button.dataset.galleryStep);
    button.hidden = items.length < 2;
    button.setAttribute("aria-disabled", String(target < 0 || target >= items.length));
  });
  controls.querySelector("[data-gallery-zoom]").hidden = !item.series;
  media.style.setProperty("--collage-zoom-width", `${Math.min(item.width || 1600, 2400)}px`);
}

function openMediaLightbox(item, tag, trigger) {
  if (!item || item.type === "file" || !item.src) return;
  lightboxReturnFocus = trigger || document.activeElement;
  document.querySelectorAll("main video").forEach((video) => video.pause());
  const lightbox = ensureDesignLightbox();
  renderLightboxItem(lightbox, item, tag);
  lightbox.setAttribute("aria-hidden", "false");
  lightbox.classList.add("is-open");
  document.body.classList.add("lightbox-open");
  document.querySelectorAll(".skip-link, .site-header, main, .site-footer").forEach((region) => { region.inert = true; });
  lightbox.querySelector(".design-lightbox-close").focus();
}

function openDesignLightbox(index, trigger) {
  const item = designGallery[Number(index)];
  if (!item || item.type === "file") return;
  const series = designCollageSeries.find(({ key }) => key === item.series);
  const group = designGalleryGroups.find(({ key }) => key === item.group);
  const items = designGallery.filter((entry) =>
    entry.type !== "file" && (series ? entry.series === series.key : entry.group === item.group)
  ).sort(collageSeriesOrder);
  galleryNavigation = { label: series?.label || group?.label || "Gallery", items, position: items.indexOf(item) };
  openMediaLightbox(item, "", trigger);
}

function openTriggerLightbox(trigger) {
  galleryNavigation = null;
  const item = {
    type: trigger.dataset.lightboxType || "image",
    src: trigger.dataset.lightboxSrc,
    poster: trigger.dataset.lightboxPoster,
    title: trigger.dataset.lightboxTitle,
    alt: trigger.dataset.lightboxAlt,
    body: trigger.dataset.lightboxBody,
    transcript: JSON.parse(trigger.dataset.lightboxTranscript || "null")
  };
  openMediaLightbox(item, trigger.dataset.lightboxTag || "Media", trigger);
}

function stepGallery(lightbox, direction) {
  if (!galleryNavigation) return;
  const next = galleryNavigation.position + direction;
  const item = galleryNavigation.items[next];
  if (!item) return;
  galleryNavigation.position = next;
  renderLightboxItem(lightbox, item, "");
}

function closeDesignLightbox(lightbox) {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  document.querySelectorAll(".skip-link, .site-header, main, .site-footer").forEach((region) => { region.inert = false; });
  lightbox.querySelector("[data-lightbox-media]").replaceChildren();
  if (lightboxReturnFocus?.isConnected) lightboxReturnFocus.focus();
  lightboxReturnFocus = null;
  galleryNavigation = null;
}

function setupDesignLightbox() {
  document.addEventListener("click", (event) => {
    const mediaTrigger = event.target.closest("[data-lightbox-src]");
    const galleryTrigger = event.target.closest("[data-gallery-index]");
    if (mediaTrigger) {
      event.preventDefault();
      openTriggerLightbox(mediaTrigger);
    } else if (galleryTrigger) {
      openDesignLightbox(galleryTrigger.dataset.galleryIndex, galleryTrigger);
    }

    const lightbox = event.target.closest("[data-design-lightbox].is-open");
    if (!lightbox) return;
    const step = event.target.closest("[data-gallery-step]");
    const zoom = event.target.closest("[data-gallery-zoom]");
    if (event.target.closest("[data-lightbox-close]")) closeDesignLightbox(lightbox);
    else if (step) stepGallery(lightbox, Number(step.dataset.galleryStep));
    else if (zoom) setGalleryZoom(lightbox, !lightbox.querySelector("[data-lightbox-media]").classList.contains("is-zoomed"));
  });

  document.addEventListener("keydown", (event) => {
    const lightbox = document.querySelector("[data-design-lightbox].is-open");
    if (!lightbox) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeDesignLightbox(lightbox);
      return;
    }
    if (galleryNavigation && ["ArrowLeft", "ArrowRight"].includes(event.key) &&
        !event.target.closest("video, .is-zoomed")) {
      event.preventDefault();
      stepGallery(lightbox, event.key === "ArrowLeft" ? -1 : 1);
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = [...lightbox.querySelectorAll("button, a, video[controls], [tabindex='0']")]
      .filter((element) => element.tabIndex >= 0 && element.getClientRects().length);
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

function updatePressedGroup(group, activeButton) {
  group.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button === activeButton));
  });
}

function featuredSpread(project, index) {
  const collection = Boolean(project.url);
  const url = project.url || projectUrl(project);
  const proof = project.links?.find(({ url }) => url === project.demoLink || url === "#media" || url === "#demo") || project.links?.[0];
  const proofUrl = proof?.url.startsWith("#") ? url + proof.url : proof?.url;
  const previewVideo = proof?.url === "#media" && (project.media?.trailer || project.media?.trailers?.[0]);
  let proofMarkup = "";
  if (previewVideo) {
    proofMarkup = `<button class="text-link" type="button" ${mediaLightboxAttributes({ ...previewVideo, type: "video" })}>${escapeHtml(proof.label)} <span aria-hidden="true">▶</span></button>`;
  } else if (proof) {
    proofMarkup = `<a class="text-link" href="${escapeHtml(proofUrl)}">${escapeHtml(proof.label)} <span aria-hidden="true">↗</span></a>`;
  }
  const metric = project.metrics?.[0];
  const stills = collection
    ? designGallery.filter(({ group, type }) => group === "posters-editorial" && type === "image").slice(0, 2)
      .map((item) => ({ image: item.preview || item.src, full: item.src, alt: galleryDescription(item) }))
    : [{ image: project.coverImage, full: project.coverImage, alt: project.coverAlt || project.title }];

  const featureVideo = !collection && (
    project.media?.trailer ||
    project.media?.trailers?.[0] ||
    project.gallery?.find((item) => item.motion)
  );
  const featureVideoSrc = featureVideo?.src || featureVideo?.motion || "";
  const softwareStage = project.category === "software" && projectPreview(project);

  return `
    <article class="feature-spread" id="feature-panel-${index}" role="tabpanel" aria-labelledby="feature-tab-${index}" tabindex="0"${index ? " hidden" : ""}>
      <div class="feature-heading">
        <div>
          <p class="eyebrow">${escapeHtml(categories[project.category].shortLabel)} · ${escapeHtml(project.year)}</p>
          <h3>${escapeHtml(project.title)}</h3>
        </div>
        <div class="feature-links">
          <a class="button primary" href="${escapeHtml(url)}">${collection ? "Browse gallery" : "Read case study"} <span aria-hidden="true">↗</span></a>
          ${proofMarkup}
        </div>
      </div>
      <div class="feature-plate${collection ? " feature-plate--posters" : ""}">
        ${softwareStage ? previewStage(project) : featureVideo ? `
          <div class="feature-video-window">
            <video controls playsinline preload="none" poster="${escapeHtml(featureVideo.poster || featureVideo.image || project.coverImage || "")}" aria-label="${escapeHtml(featureVideo.body || featureVideo.alt || featureVideo.title || `${project.title} project video`)}">
              <source src="${escapeHtml(featureVideoSrc)}"${videoSourceTypeAttribute(featureVideo)}>
              <a href="${escapeHtml(featureVideoSrc)}">Open ${escapeHtml(featureVideo.title || "project video")}</a>
            </video>
            ${featureVideo.title ? `<p class="feature-video-caption">${escapeHtml(featureVideo.title)}${featureVideo.eyebrow ? ` · ${escapeHtml(featureVideo.eyebrow)}` : ""}</p>` : ""}
            ${videoTranscriptMarkup(featureVideo.transcript)}
          </div>
        ` : stills.map(({ image, full, alt }) => `
          <button class="media-lightbox-trigger feature-visual" type="button" ${mediaLightboxAttributes({
            image: full,
            title: collection ? "Gallery preview" : project.title,
            alt
          }, "Project preview")} aria-label="Enlarge preview. ${escapeHtml(alt)}">
            <img src="${escapeHtml(image)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">
            <span class="media-action-label" aria-hidden="true">Enlarge ↗</span>
          </button>
        `).join("")}
      </div>
      <div class="feature-caption">
        <div class="feature-copy">
          <p>${escapeHtml(project.summary)}</p>
          ${project.role ? `<p class="feature-role"><strong>My role</strong> ${escapeHtml(project.role)}</p>` : ""}
        </div>
        ${metric ? `<p class="feature-evidence"><strong>${escapeHtml(metric.value)}</strong> ${escapeHtml(metric.label)}</p>` : ""}
      </div>
    </article>
  `;
}

function renderFeaturedWork() {
  const container = document.querySelector("[data-render-featured]");
  if (!container) return;
  const featured = projectsFromSlugs(featuredProjectSlugs);
  featured.splice(4, 0, featuredDesign);

  container.innerHTML = `
    <div class="feature-tabs" role="tablist" aria-label="Selected work previews">
      ${featured.map((project, index) => `
        <button class="feature-tab" id="feature-tab-${index}" type="button" role="tab"
          aria-controls="feature-panel-${index}" aria-selected="${index === 0}" tabindex="${index ? -1 : 0}">
          <img class="feature-tab-frame" src="${escapeHtml(project.coverImage || categories[project.category].coverImage)}" alt="" loading="lazy" decoding="async">
          <span class="feature-tab-discipline">${escapeHtml(categories[project.category].shortLabel)}</span>
          <strong>${escapeHtml(project.title)}</strong>
          <span class="feature-tab-arrow" aria-hidden="true">→</span>
        </button>
      `).join("")}
    </div>
    <div class="feature-panels">${featured.map(featuredSpread).join("")}</div>
  `;

  const list = container.querySelector("[role='tablist']");
  const tabs = [...list.querySelectorAll("[role='tab']")];
  const panels = container.querySelectorAll("[role='tabpanel']");
  const compact = window.matchMedia("(max-width: 760px)");
  const setOrientation = () => list.setAttribute("aria-orientation", compact.matches ? "horizontal" : "vertical");
  setOrientation();
  compact.addEventListener("change", setOrientation);

  const setTabStop = (index) => tabs.forEach((tab, position) => { tab.tabIndex = index === position ? 0 : -1; });

  list.addEventListener("click", (event) => {
    const selected = tabs.indexOf(event.target.closest("[role='tab']"));
    if (selected < 0) return;
    tabs.forEach((tab, index) => {
      tab.setAttribute("aria-selected", String(index === selected));
      panels[index].hidden = index !== selected;
    });
    setTabStop(selected);
  });

  list.addEventListener("keydown", (event) => {
    const focused = tabs.indexOf(event.target);
    if (focused < 0) return;

    const previous = compact.matches ? "ArrowLeft" : "ArrowUp";
    const next = compact.matches ? "ArrowRight" : "ArrowDown";
    const destinations = {
      Home: 0,
      End: tabs.length - 1,
      [previous]: (focused + tabs.length - 1) % tabs.length,
      [next]: (focused + 1) % tabs.length
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    const destination = destinations[event.key];
    setTabStop(destination);
    tabs[destination].focus();
  });

  list.addEventListener("focusout", (event) => {
    if (!list.contains(event.relatedTarget)) setTabStop(tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true"));
  });
}

function addArchiveViews(container) {
  container.insertAdjacentHTML("beforebegin", `
    <div class="project-browser-tools">
      <div class="project-options" role="group" aria-label="Project layout">
        <button type="button" aria-controls="${container.id}" data-project-layout="sheet" aria-pressed="true">Contact sheet</button>
        <button type="button" aria-controls="${container.id}" data-project-layout="list" aria-pressed="false">List</button>
      </div>
    </div>
  `);

  const group = container.previousElementSibling.querySelector(".project-options");
  group.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-project-layout]");
    if (!button) return;
    updatePressedGroup(group, button);
    container.classList.toggle("project-grid--list", button.dataset.projectLayout === "list");
    document.dispatchEvent(new Event("preview-layout-change"));
  });
}

function renderProjects() {
  document.querySelectorAll("[data-render-projects]").forEach((container) => {
    const list = projects.filter((project) => project.category === document.body.dataset.category);
    container.innerHTML = list.map(projectCard).join("");
    addArchiveViews(container);
  });
}

function renderWorkIndex() {
  const container = document.querySelector("[data-render-project-index]");
  if (!container) return;

  const normalize = (value) => value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
  container.innerHTML = Object.entries(categories).map(([key, category]) => {
    const archive = categoryUrl(key);
    const entries = key === "design"
      ? [
          ...designGalleryGroups.map(({ key: group, label, intro }) => ({ title: label, url: `${archive}#design-group-${group}`, summary: intro })),
          ...designCollageSeries.map(({ key: series, label, intro }) => ({ title: `${label} collages`, url: `${archive}#collage-${series}`, summary: intro }))
        ]
      : projects.filter((project) => project.category === key).map((project) => ({ ...project, url: projectUrl(project) }));

    return `
      <section class="work-list" data-index-discipline="${escapeHtml(key)}" aria-labelledby="work-${escapeHtml(key)}">
        <h3 id="work-${escapeHtml(key)}"><a href="${archive}">${escapeHtml(category.label)} <span aria-hidden="true">↗</span></a></h3>
        <ul role="list">
          ${entries.map(({ title, url, role, type, year, summary, cardNote }) => {
            const search = normalize([title, category.label, role, type, year, summary, cardNote].join(" "));
            return `<li data-index-search="${escapeHtml(search)}"><a href="${escapeHtml(url)}">${escapeHtml(title)} <span aria-hidden="true">↗</span></a></li>`;
          }).join("")}
        </ul>
      </section>
    `;
  }).join("");

  container.insertAdjacentHTML("beforebegin", `
    <div class="work-index-tools">
      <label for="work-search">Search work</label>
      <div class="work-search-box">
        <input type="search" id="work-search" placeholder="Project, role, or tool" aria-controls="work-results" autocomplete="off">
        <button class="button" type="button" data-clear-work disabled>Clear</button>
      </div>
      <div class="work-filter-row">
        <div class="project-options" role="group" aria-label="Filter work by discipline">
          <button type="button" data-work-filter="all" aria-controls="work-results" aria-pressed="true">All</button>
          ${Object.entries(categories).map(([key, { shortLabel }]) => `
            <button type="button" data-work-filter="${escapeHtml(key)}" aria-controls="work-results" aria-pressed="false">${escapeHtml(shortLabel)}</button>
          `).join("")}
        </div>
        <p class="work-count" role="status" aria-atomic="true"></p>
      </div>
    </div>
  `);

  const tools = container.previousElementSibling;
  const input = tools.querySelector("#work-search");
  const filters = tools.querySelector(".project-options");
  const clear = tools.querySelector("[data-clear-work]");
  const status = tools.querySelector(".work-count");
  const groups = [...container.querySelectorAll(".work-list")].map((group) => ({
    group, entries: [...group.querySelectorAll("[data-index-search]")]
  }));

  const filterProjects = () => {
    const filter = filters.querySelector("[aria-pressed='true']").dataset.workFilter;
    const terms = normalize(input.value).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    groups.forEach(({ group, entries }) => {
      const inDiscipline = filter === "all" || group.dataset.indexDiscipline === filter;
      entries.forEach((entry) => {
        entry.hidden = !inDiscipline || !terms.every((term) => entry.dataset.indexSearch.includes(term));
      });
      const matches = entries.filter((entry) => !entry.hidden).length;
      group.hidden = !matches;
      count += matches;
    });
    clear.disabled = !input.value && filter === "all";
    status.textContent = count ? `${count} ${count === 1 ? "result" : "results"}` : "No matching work. Try another search or discipline.";
  };

  input.addEventListener("input", filterProjects);
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-work-filter]");
    if (!button) return;
    updatePressedGroup(filters, button);
    filterProjects();
  });
  clear.addEventListener("click", () => {
    input.value = "";
    input.focus();
    updatePressedGroup(filters, filters.firstElementChild);
    filterProjects();
  });
  filterProjects();
}

function renderArchiveNav() {
  const container = document.querySelector("[data-render-archive-nav]");
  if (!container) return;

  container.innerHTML = `
    <nav class="archive-nav" aria-label="Portfolio disciplines">
      <a href="index.html#work-index">All work</a>
      ${Object.entries(categories).map(([key, category]) => `
        <a href="${categoryUrl(key)}"${key === document.body.dataset.category ? ' aria-current="page"' : ""}>${escapeHtml(category.shortLabel)}</a>
      `).join("")}
    </nav>
  `;
}

function renderCategoryHero() {
  const hero = document.querySelector("[data-render-category-hero]");
  if (!hero) return;

  const key = document.body.dataset.category;
  const category = categories[key];
  const isDesign = key === "design";
  const count = isDesign ? designGallery.length : projects.filter((project) => project.category === key).length;
  const assetFit = category.coverFormat === "poster" ? " archive-photo--poster" : "";

  hero.setAttribute("aria-labelledby", "archive-heading");
  hero.innerHTML = `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="index.html#work-index">All work</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(category.shortLabel)}</span>
    </nav>
    <div class="archive-hero-grid">
      <div class="archive-hero-copy">
        <p class="eyebrow">${count} ${isDesign ? "gallery pieces" : "case studies"}</p>
        <h1 id="archive-heading">${escapeHtml(category.label)}</h1>
        <p class="archive-intro">${escapeHtml(category.intro)}</p>
        <a class="cover-link" href="${isDesign ? "#design-gallery" : "#case-studies"}">Browse ${isDesign ? "gallery" : "case studies"} <span aria-hidden="true">↓</span></a>
      </div>
      <figure class="archive-figure">
        <button class="media-lightbox-trigger archive-photo${assetFit}" type="button" ${mediaLightboxAttributes({
          image: category.coverImage,
          title: "Collection cover",
          alt: category.coverAlt,
          body: category.coverCaption
        }, category.shortLabel)} aria-label="Enlarge cover. ${escapeHtml(category.coverAlt)}">
          <img src="${escapeHtml(category.coverImage)}" alt="${escapeHtml(category.coverAlt)}" style="--image-position: ${escapeHtml(category.coverPosition || "center")}" fetchpriority="high" decoding="async">
          <span class="media-action-label" aria-hidden="true">Enlarge ↗</span>
        </button>
        ${category.coverCaption ? `<figcaption>${escapeHtml(category.coverCaption)}</figcaption>` : ""}
      </figure>
    </div>
  `;
}

// renders chronological project process steps.
function processMarkup(items) {
  return items
    .map((item) => `
      <li class="process-step">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.body)}</p>
      </li>
    `)
    .join("");
}

// renders reusable detail cards for technical and media sections.
function detailCardMarkup(items = []) {
  return items
    .map((item) => `
      <article class="detail-card">
        <p class="section-kicker">${escapeHtml(item.eyebrow || "Detail")}</p>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.body)}</p>
      </article>
    `)
    .join("");
}

// renders selected media entries with optional image controls.
function galleryItemMarkup(item, project) {
  const data = typeof item === "string" ? { title: item } : item;
  const title = data.title || data.label || "Selected media";
  const kicker = data.eyebrow || data.type || "Media";
  const body = data.body || "";
  const imageStyles = [];
  if (data.position) imageStyles.push(`object-position: ${escapeHtml(data.position)};`);
  if (data.fit) imageStyles.push(`object-fit: ${escapeHtml(data.fit)};`);

  if (data.image) {
    return `
      <article class="gallery-item gallery-image-card" id="${evidenceAnchorId(project, title)}">
        <figure class="gallery-proof-media">
          <button class="media-lightbox-trigger" type="button" ${mediaLightboxAttributes({
            image: data.image,
            src: data.motion,
            poster: data.motion ? data.image : undefined,
            title,
            eyebrow: kicker,
            alt: data.alt || `${project.title} media: ${title}`,
            body
          }, "Selected media")} aria-label="${data.motion ? "Open animation of" : "Enlarge"} ${escapeHtml(title)}">
            <img src="${escapeHtml(data.image)}" alt="${escapeHtml(data.alt || `${project.title} media: ${title}`)}" loading="lazy" decoding="async" style="${imageStyles.join(" ")}">
            <span class="media-action-label" aria-hidden="true">${data.motion ? "Play animation" : "Enlarge image"}</span>
          </button>
        </figure>
        <div class="gallery-proof-copy">
          <p class="section-kicker">${escapeHtml(kicker)}</p>
          <h4>${escapeHtml(title)}</h4>
          ${body ? `<p>${escapeHtml(body)}</p>` : ""}
        </div>
      </article>
    `;
  }

  return `
    <article class="gallery-item gallery-text-card">
      <span>${escapeHtml(title)}</span>
    </article>
  `;
}

// renders interface or media rows on project pages.
function screenMarkup(screens = [], project) {
  return screens
    .map((screen) => {
      const details = Array.isArray(screen.details) ? screen.details : [];
      const imageStyles = [];
      if (screen.position) imageStyles.push(`object-position: ${escapeHtml(screen.position)};`);
      if (screen.fit) imageStyles.push(`object-fit: ${escapeHtml(screen.fit)};`);
      const imageStyle = imageStyles.length ? ` style="${imageStyles.join(" ")}"` : "";
      return `
        <article class="screen-card" id="${evidenceAnchorId(project, screen.title)}">
          <figure class="screen-shot">
            <button class="media-lightbox-trigger" type="button" ${mediaLightboxAttributes({
              image: screen.image,
              title: screen.title,
              eyebrow: screen.eyebrow,
              alt: screen.alt,
              body: screen.body
            }, "Interface screen")} aria-label="Enlarge ${escapeHtml(screen.title)}">
              <img src="${escapeHtml(screen.image)}" alt="${escapeHtml(screen.alt)}" loading="lazy" decoding="async"${imageStyle}>
              <span class="media-action-label" aria-hidden="true">Enlarge image</span>
            </button>
          </figure>
          <div class="screen-copy">
            <p class="section-kicker">${escapeHtml(screen.eyebrow)}</p>
            <h4>${escapeHtml(screen.title)}</h4>
            <p>${escapeHtml(screen.body)}</p>
            ${details.length ? `
              <ul class="screen-details">
                ${details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join("")}
              </ul>
            ` : ""}
          </div>
        </article>
      `;
    })
    .join("");
}

// hides the screen section when a project has no screen media.
function screenSectionMarkup(project) {
  const screens = visibleScreensFor(project);
  if (!screens.length) return "";

  return `
    <section class="screen-section" id="screens">
      <h3>${escapeHtml(project.screensTitle || "Project screens")}</h3>
      <div class="screen-grid">
        ${screenMarkup(screens, project)}
      </div>
    </section>
  `;
}

// renders trailers and animation sets when media is attached.
function projectMediaSectionMarkup(project) {
  const media = project.media || {};
  const trailers = Array.isArray(media.trailers)
    ? media.trailers
    : (media.trailer ? [media.trailer] : []);
  const animations = Array.isArray(media.animations) ? media.animations : [];
  if (!trailers.length && !animations.length) return "";

  return `
    <section class="media-section" id="media">
      <h3>${escapeHtml(media.title || "Project video")}</h3>
      <div class="media-stack">
        ${trailers.map((trailer) => `
          <article class="trailer-card" id="${evidenceAnchorId(project, trailer.title || "Project trailer")}">
            <div class="trailer-window">
              <video controls playsinline preload="none" aria-label="${escapeHtml(trailer.title || "Project video")}"${trailer.poster ? ` poster="${escapeHtml(trailer.poster)}"` : ""}>
                <source src="${escapeHtml(trailer.src)}"${videoSourceTypeAttribute(trailer) || ' type="video/mp4"'}>
                <a href="${escapeHtml(trailer.src)}">Open ${escapeHtml(trailer.title || "project video")}</a>
              </video>
            </div>
            <div class="trailer-copy">
              <p class="section-kicker">${escapeHtml(trailer.eyebrow || "Trailer")}</p>
              <h4>${escapeHtml(trailer.title || "Project trailer")}</h4>
              <p>${escapeHtml(trailer.body || "")}</p>
              <button class="button secondary trailer-enlarge" type="button" ${mediaLightboxAttributes({
                type: "video",
                src: trailer.src,
                poster: trailer.poster,
                title: trailer.title || "Project trailer",
                eyebrow: trailer.eyebrow || "Trailer",
                body: trailer.body,
                transcript: trailer.transcript
              }, "Trailer")} aria-label="Enlarge ${escapeHtml(trailer.title || "project trailer")}">Enlarge video</button>
              ${videoTranscriptMarkup(trailer.transcript)}
            </div>
          </article>
        `).join("")}

        ${animations.length ? `
          <div class="animation-panel" id="animations">
            <div class="animation-panel-heading">
              <p class="section-kicker">Player animation set</p>
              <h4>Motion states made for Scylax</h4>
            </div>
            <div class="animation-grid">
              ${animations.map((animation) => `
                <article class="animation-card" id="${evidenceAnchorId(project, animation.title || "Animation")}">
                  <button class="media-lightbox-trigger" type="button" ${mediaLightboxAttributes({
                    src: animation.src,
                    poster: animation.poster,
                    title: animation.title,
                    eyebrow: "Animation",
                    alt: animation.alt,
                    body: animation.body
                  }, "Animation")} aria-label="Open ${escapeHtml(animation.title)} animation">
                    <img src="${escapeHtml(animation.poster)}" alt="${escapeHtml(animation.alt)}" loading="lazy" decoding="async">
                    <span class="media-action-label" aria-hidden="true">Play animation</span>
                  </button>
                  <div>
                    <h5>${escapeHtml(animation.title)}</h5>
                    <p>${escapeHtml(animation.body)}</p>
                  </div>
                </article>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </div>
    </section>
  `;
}

// formats demo command output for the fake terminal.
function demoOutputText(demo, command) {
  const prompt = demo.prompt || "$";
  const output = Array.isArray(command.output) ? command.output : [];
  return [`${prompt} ${command.command}`, ...output].join("\n");
}

// renders the interactive command replay section.
function projectDemoSectionMarkup(project) {
  const demo = project.demo || {};
  const commands = Array.isArray(demo.commands) ? demo.commands : [];
  if (!commands.length) return "";

  const firstCommand = commands[0];
  const topology = Array.isArray(demo.topology) ? demo.topology : [];

  return `
    <section class="demo-section" id="demo">
      <h3>${escapeHtml(demo.title || "Interactive demo")}</h3>
      <div class="demo-shell">
        <div class="demo-copy">
          <p>${escapeHtml(demo.body || "")}</p>
          ${topology.length ? `
            <div class="demo-topology" role="group" aria-label="Demo topology">
              ${topology.map((item) => `
                <div class="demo-node">
                  <strong>${escapeHtml(item.node)}</strong>
                  <span>${escapeHtml((item.neighbors || []).join("  ->  "))}</span>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </div>

        <div class="demo-console" data-demo-console>
          <div class="demo-terminal-bar">Command output</div>
          <pre data-demo-output aria-live="polite" tabindex="0">${escapeHtml(demoOutputText(demo, firstCommand))}</pre>
          <div class="demo-command-row" role="group" aria-label="Replay demo commands">
            ${commands.map((item, index) => `
              <button class="demo-command ${index === 0 ? "active" : ""}" type="button" data-demo-command="${index}" aria-pressed="${index === 0}">
                ${escapeHtml(item.label || item.command)}
              </button>
            `).join("")}
          </div>
          <p class="demo-note" data-demo-note>${escapeHtml(firstCommand.note || "")}</p>
        </div>
      </div>
    </section>
  `;
}

// assembles the full case-study page for the current project slug.
function renderProjectDetail() {
  const root = document.querySelector("[data-render-project-detail]");
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("project") || projects[0].slug;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    root.innerHTML = `
      <section class="section">
        <div class="case-card">
          <h1>Project not found.</h1>
          <p>Browse the work index to find a case study.</p>
          <a class="button primary" href="index.html#work-index">Work index</a>
        </div>
      </section>
    `;
    return;
  }

  document.title = `${project.title} — Guico`;
  document.body.dataset.category = project.category;
  const category = categories[project.category];
  const related = projects.filter((item) => item.category === project.category && item.slug !== project.slug);
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(currentIndex - 1 + projects.length) % projects.length];
  const next = projects[(currentIndex + 1) % projects.length];
  const gallery = Array.isArray(project.gallery) ? project.gallery : [];
  const hasCover = hasRealImage(project.coverImage);
  const screens = screenSectionMarkup(project);
  const video = projectMediaSectionMarkup(project);
  const demo = projectDemoSectionMarkup(project);
  const proofAction = project.links.find(({ url }) => url === project.demoLink || url === "#media" || url === "#demo");
  const sectionLinks = [
    ["what", "Overview"],
    ["role", "Role & Collaboration"],
    ["process", "Process & Iteration"],
    ["technical", "How It Works"],
    ["takeaways", "Results & Takeaways"],
    ["proof", "Demo & Media"],
    ["launch", "Links & Materials"]
  ];
  const heading = Object.fromEntries(sectionLinks);

  root.innerHTML = `
    <section class="section project-hero" aria-labelledby="project-title">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="index.html#work-index">All work</a><span aria-hidden="true">/</span><a href="${categoryUrl(project.category)}">${escapeHtml(category.label)}</a>
      </nav>
      <div class="project-hero-grid">
        <div class="project-title-row">
          <p class="eyebrow">${escapeHtml(project.type)}</p>
          <h1 id="project-title">${escapeHtml(project.title)}</h1>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
        </div>
        ${hasCover ? `
          <figure class="project-hero-card">
            <button class="media-lightbox-trigger project-cover-trigger" type="button" ${mediaLightboxAttributes({
              image: project.coverImage,
              title: project.title,
              eyebrow: "Project cover",
              alt: project.coverAlt || `${project.title} cover image`,
              body: project.summary
            }, "Cover")} aria-label="Enlarge ${escapeHtml(project.title)} cover image">
              <img class="project-cover-image" src="${escapeHtml(project.coverImage)}" alt="${escapeHtml(project.coverAlt || `${project.title} cover image`)}" fetchpriority="high" decoding="async">
              <span class="media-action-label" aria-hidden="true">Enlarge ↗</span>
            </button>
          </figure>
        ` : ""}
      </div>
      <div class="project-meta-row">
        <dl class="project-facts">
          <div class="fact"><dt>Role</dt><dd>${escapeHtml(project.role)}</dd></div>
          <div class="fact"><dt>Year</dt><dd>${escapeHtml(project.year)}</dd></div>
          <div class="fact"><dt>Status</dt><dd>${escapeHtml(project.status)}</dd></div>
        </dl>
        <div class="hero-actions">
          <a class="button primary" href="#what">Read case study <span aria-hidden="true">↓</span></a>
          ${proofAction
            ? `<a class="button secondary" href="${escapeHtml(proofAction.url)}">${escapeHtml(proofAction.label)} <span aria-hidden="true">${proofAction.url.startsWith("#") ? "↓" : "↗"}</span></a>`
            : '<a class="button secondary" href="#launch">Project materials <span aria-hidden="true">↓</span></a>'}
        </div>
      </div>
    </section>

    <div class="section case-layout">
      <details class="case-jump" open>
        <summary id="case-jump-title">Contents <span class="case-jump-current" aria-hidden="true"></span><span class="case-jump-icon" aria-hidden="true"></span></summary>
        <nav aria-labelledby="case-jump-title">
          <ul role="list">${sectionLinks.map(([href, label]) => `<li><a href="#${href}">${escapeHtml(label)}</a></li>`).join("")}</ul>
        </nav>
      </details>
      <div class="case-copy">
        <section class="case-section" id="what" aria-labelledby="overview-heading">
          <h2 id="overview-heading">${escapeHtml(heading.what)}</h2>
          <div class="case-stack">
            <div class="case-card"><p>${escapeHtml(project.what)}</p></div>
            <div class="case-card" id="goals">
              <h3>Goals and constraints</h3>
              <ul class="case-list">${[...project.goals, ...project.constraints].map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
            </div>
          </div>
        </section>

        <section class="case-section" id="role" aria-labelledby="role-heading">
          <h2 id="role-heading">${escapeHtml(heading.role)}</h2>
          <div class="case-card">
            <h3>${escapeHtml(project.role)}</h3>
            ${project.collaboration ? `<p>${escapeHtml(project.collaboration)}</p>` : ""}
          </div>
        </section>

        <section class="case-section" id="process" aria-labelledby="process-heading">
          <h2 id="process-heading">${escapeHtml(heading.process)}</h2>
          <ol class="process-grid" role="list">
            ${processMarkup(project.process)}
          </ol>
          ${processEvidenceMarkup(project)}
        </section>

        <section class="case-section" id="technical" aria-labelledby="technical-heading">
          <h2 id="technical-heading">${escapeHtml(heading.technical)}</h2>
          <div class="detail-grid">
            ${detailCardMarkup(project.technical)}
          </div>
        </section>

        <section class="case-section" id="takeaways" aria-labelledby="results-heading">
          <h2 id="results-heading">${escapeHtml(heading.takeaways)}</h2>
          <div class="case-stack">
            ${project.metrics?.length ? `
              <dl class="case-metrics">
                ${project.metrics.map((item) => `
                  <div class="metric">
                    <dt>${escapeHtml(item.label)}</dt>
                    <dd>${escapeHtml(item.value)}</dd>
                  </div>
                `).join("")}
              </dl>
            ` : ""}
            <div class="case-card" id="solutions">
              <h3>What came out of it</h3>
              <ul class="case-list">${project.solutions.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
            </div>
            <div class="case-card">
              <h3>What I learned</h3>
              <ul class="case-list">${project.takeaways.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
            </div>
          </div>
        </section>

        <section class="case-section" id="proof" aria-labelledby="proof-heading">
          <h2 id="proof-heading">${escapeHtml(heading.proof)}</h2>
          <div class="case-stack case-proof">
            ${project.demoLink ? `
              <div class="case-card">
                <h3>Interactive prototype</h3>
                <p>Try the sample workflow in your browser.</p>
                <a class="button primary" href="${escapeHtml(project.demoLink)}">Try Picknic</a>
              </div>
            ` : ""}
            ${demo}
            ${video}
            ${screens}
            ${gallery.length ? `
              <section id="gallery">
                <h3>Selected media</h3>
                <div class="gallery-grid">
                  ${gallery.map((item) => galleryItemMarkup(item, project)).join("")}
                </div>
              </section>
            ` : ""}
            ${!demo && !video && !screens && !gallery.length && !project.demoLink
              ? '<p class="case-card">See Links &amp; Materials for the project references.</p>' : ""}
          </div>
        </section>

        <section class="case-section" id="launch" aria-labelledby="links-heading">
          <h2 id="links-heading">${escapeHtml(heading.launch)}</h2>
          ${project.launchNote ? `<p class="launch-note">${escapeHtml(project.launchNote)}</p>` : ""}
          <nav class="launch-link-grid" aria-label="${escapeHtml(project.title)} links">
            ${project.links.map((link) => `
              <a class="project-link" href="${escapeHtml(link.url)}">${escapeHtml(link.label)} <span aria-hidden="true">↗</span></a>
            `).join("")}
          </nav>
        </section>
      </div>
    </div>

    ${related.length ? `
      <nav class="section related" aria-labelledby="related-title">
        <div class="section-heading"><p class="related-heading" id="related-title">Related work</p></div>
        <div class="project-grid">${related.slice(0, 2).map(projectCard).join("")}</div>
      </nav>
    ` : ""}

    <nav class="section next-prev" aria-label="Project navigation">
      <a href="${projectUrl(previous)}"><span>← Previous project</span><strong>${escapeHtml(previous.title)}</strong></a>
      <a href="${projectUrl(next)}"><span>Next project →</span><strong>${escapeHtml(next.title)}</strong></a>
    </nav>
  `;
}

// wires demo buttons to swap terminal output without navigation.
function setupProjectDemo() {
  const consoleRoot = document.querySelector("[data-demo-console]");
  if (!consoleRoot) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("project") || projects[0].slug;
  const project = projects.find((item) => item.slug === slug);
  const demo = project?.demo;
  const commands = Array.isArray(demo?.commands) ? demo.commands : [];
  const output = consoleRoot.querySelector("[data-demo-output]");
  const note = consoleRoot.querySelector("[data-demo-note]");

  consoleRoot.querySelectorAll("[data-demo-command]").forEach((button) => {
    button.addEventListener("click", () => {
      const command = commands[Number(button.dataset.demoCommand)];
      if (!command || !output) return;

      output.textContent = demoOutputText(demo, command);
      if (note) note.textContent = command.note || "";

      consoleRoot.querySelectorAll("[data-demo-command]").forEach((item) => {
        item.classList.toggle("active", item === button);
        item.setAttribute("aria-pressed", String(item === button));
      });

    });
  });
}

function setupReadingNavigation() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const contents = document.querySelector(".case-jump");
  const links = contents ? [...contents.querySelectorAll("a[href^='#']")] : [];
  const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
  const currentLabel = contents?.querySelector(".case-jump-current");
  const compact = window.matchMedia("(max-width: 700px)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = -1;
  let frame = 0;

  const update = () => {
    const root = document.documentElement;
    const range = root.scrollHeight - root.clientHeight;
    const progress = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
    const readingLine = header.getBoundingClientRect().height + (contents && compact.matches ? contents.querySelector("summary").offsetHeight : 0) + 40;
    const next = sections.findLastIndex((section) => section?.getBoundingClientRect().top <= readingLine);

    if (reducedMotion.matches) header.style.removeProperty("--reading-progress");
    else header.style.setProperty("--reading-progress", progress.toFixed(4));
    if (next !== current) {
      links[current]?.removeAttribute("aria-current");
      links[next]?.setAttribute("aria-current", "location");
      if (currentLabel) currentLabel.textContent = links[next]?.textContent || "";
      current = next;
    }
    frame = 0;
  };
  const schedule = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };

  if (contents) {
    const matchLayout = () => { contents.open = !compact.matches; };
    compact.addEventListener("change", matchLayout);
    matchLayout();

    contents.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      const heading = sections[links.indexOf(link)]?.querySelector("h2");
      if (!heading || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      if (compact.matches) contents.open = false;
      heading.tabIndex = -1;
      // The link scrolls to the section before its heading receives focus.
      window.requestAnimationFrame(() => heading.focus({ preventScroll: true }));
    });

    contents.addEventListener("focusout", (event) => {
      if (compact.matches && event.relatedTarget && !contents.contains(event.relatedTarget)) contents.open = false;
    });

    contents.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !contents.open) return;
      contents.open = false;
      contents.querySelector("summary").focus();
    });
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("load", schedule);
  reducedMotion.addEventListener("change", schedule);
  if ("ResizeObserver" in window) new ResizeObserver(schedule).observe(document.body);
  schedule();
}

function setupPreviewMotion() {
  const stages = [...document.querySelectorAll("[data-preview-stage]")];
  if (!stages.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let preference = "";
  try { preference = localStorage.getItem("guico-preview-motion") || ""; } catch (_) { /* Storage is optional. */ }
  let enabled = !reduced.matches && preference !== "off" && !navigator.connection?.saveData;
  const visible = new Set();
  const tools = document.createElement("div");
  tools.className = "preview-motion-tools";
  tools.innerHTML = '<button type="button" class="preview-motion-toggle" aria-pressed="false"><span class="preview-toggle-icon" aria-hidden="true"></span> Motion previews <span class="preview-toggle-state"></span></button>';
  const button = tools.querySelector("button");
  const state = tools.querySelector(".preview-toggle-state");
  const archiveTools = document.querySelector(".project-browser-tools");
  const feature = document.querySelector("[data-render-featured]");
  const related = stages[0].closest(".project-grid");
  if (archiveTools) archiveTools.append(tools);
  else if (feature) feature.before(tools);
  else if (related) related.before(tools);
  else stages[0].before(tools);

  function syncStage(stage) {
    const active = enabled && visible.has(stage) && !document.hidden && !stage.closest(".project-grid--list");
    const animation = stage.querySelector("[data-preview-animation]");
    const video = stage.querySelector("[data-preview-video]");
    if (animation) {
      if (active && !animation.hasAttribute("src")) animation.src = animation.dataset.previewAnimation;
      if (!active) {
        animation.removeAttribute("src");
        stage.classList.remove("is-playing");
      }
    }
    if (video) {
      if (active) {
        if (!video.hasAttribute("src")) video.src = video.dataset.previewVideo;
        video.muted = true;
        video.play().catch(() => stage.classList.remove("is-playing"));
      } else {
        video.pause();
        stage.classList.remove("is-playing");
      }
    }
  }

  function syncAll() {
    button.setAttribute("aria-pressed", String(enabled));
    state.textContent = enabled ? "On" : "Off";
    stages.forEach(syncStage);
  }

  stages.forEach((stage) => {
    const animation = stage.querySelector("[data-preview-animation]");
    const video = stage.querySelector("[data-preview-video]");
    animation?.addEventListener("load", () => {
      if (enabled && visible.has(stage) && !stage.closest(".project-grid--list")) stage.classList.add("is-playing");
    });
    animation?.addEventListener("error", () => stage.classList.remove("is-playing"));
    if (video) {
      const start = Number(video.dataset.previewStart) || 0;
      const duration = Number(video.dataset.previewDuration) || 8;
      const showVideo = () => {
        if (enabled && visible.has(stage) && !video.seeking && video.currentTime >= start - 0.1 && !stage.closest(".project-grid--list")) stage.classList.add("is-playing");
      };
      video.addEventListener("loadedmetadata", () => {
        if (start && Number.isFinite(video.duration) && start < video.duration) video.currentTime = start;
      });
      video.addEventListener("playing", showVideo);
      video.addEventListener("seeked", () => { if (!video.paused) showVideo(); });
      video.addEventListener("timeupdate", () => {
        if (video.currentTime >= start + duration) video.currentTime = start;
      });
      video.addEventListener("ended", () => {
        video.currentTime = start;
        if (enabled && visible.has(stage) && !document.hidden) video.play().catch(() => {});
      });
      video.addEventListener("error", () => stage.classList.remove("is-playing"));
    }
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
        syncStage(entry.target);
      });
    }, { rootMargin: "0px", threshold: 0.1 });
    stages.forEach((stage) => observer.observe(stage));
  } else {
    stages.forEach((stage) => visible.add(stage));
  }

  button.addEventListener("click", () => {
    enabled = !enabled;
    preference = enabled ? "on" : "off";
    try { localStorage.setItem("guico-preview-motion", preference); } catch (_) { /* Storage is optional. */ }
    syncAll();
  });
  reduced.addEventListener("change", () => {
    enabled = !reduced.matches && preference !== "off" && !navigator.connection?.saveData;
    syncAll();
  });
  document.addEventListener("visibilitychange", syncAll);
  document.addEventListener("preview-layout-change", syncAll);
  syncAll();
}

document.addEventListener("DOMContentLoaded", () => {
  renderCategoryHero();
  renderArchiveNav();
  renderFeaturedWork();
  renderWorkIndex();
  renderDesignGallery();
  renderProjects();
  renderProjectDetail();
  setupDesignLightbox();
  setupProjectDemo();
  setupPreviewMotion();
  setupReadingNavigation();

  const fragment = window.location.hash.slice(1);
  if (fragment) document.getElementById(fragment)?.scrollIntoView();
});
