// ============================================
// Kendra Worden — Portfolio interactions
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  document.querySelectorAll("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));

  // Highlight the current page in the nav
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });

  // Header border once the page scrolls
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  const setMenu = open => {
    links.classList.toggle("open", open);
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  };
  toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  links.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 720) setMenu(false); });

  // Work page
  if (document.querySelector(".work-grid")) initWork();

  // Fade sections in as they scroll into view
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
});

// ============================================
// Work page: project cards + case study panel
// ============================================
function initWork() {
  const grid = document.querySelector(".work-grid");
  const projects = window.PROJECTS || [];

  const cover = (p, cls) => p.image
    ? `<img class="${cls}" src="${p.image}" alt="${p.brand}" loading="lazy">`
    : `<div class="${cls} ${p.cover}">${p.brand}</div>`;

  const mediaItem = m => m.type === "grid"
    ? `<figure class="media-item">
         <div class="media-grid">${m.images.map(i => `<a href="${i.src}" target="_blank" rel="noopener"><img src="${i.src}" alt="${i.alt || ""}" loading="lazy"></a>`).join("")}</div>
         ${m.caption ? `<figcaption>${m.caption}</figcaption>` : ""}
       </figure>`
    : m.type === "video"
    ? `<figure class="media-item${m.vertical ? " vertical" : ""}">
         <video controls playsinline preload="none" poster="${m.poster}" src="${m.src}"></video>
         ${m.caption ? `<figcaption>${m.caption}</figcaption>` : ""}
       </figure>`
    : `<figure class="media-item${m.vertical ? " vertical" : ""}">
         <a href="${m.src}" target="_blank" rel="noopener"><img src="${m.src}" alt="${m.alt || ""}" loading="lazy"></a>
         ${m.caption ? `<figcaption>${m.caption}</figcaption>` : ""}
       </figure>`;

  grid.innerHTML = projects.map((p, i) => `
    <article class="project reveal" data-index="${i}" tabindex="0" role="button" aria-label="Open case study: ${p.brand}, ${p.title}">
      <div class="project-media">
        ${cover(p, "project-cover")}
        <div class="project-overlay" aria-hidden="true">
          <span class="overlay-title">${p.brand}</span>
          <span class="overlay-cta">View case study →</span>
        </div>
      </div>
    </article>
  `).join("");

  const modal = document.querySelector(".modal");
  const panel = modal.querySelector(".modal-panel");
  const content = modal.querySelector(".modal-content");
  let lastFocus = null;

  const open = i => {
    const p = projects[i];
    content.innerHTML = `
      <div class="modal-hero ${p.cover}">${p.brand}</div>
      <div class="modal-body">
        <span class="eyebrow">${p.brand}</span>
        <h2>${p.title}</h2>
        ${p.sections.map(s => `
          <h4>${s.label}</h4>
          <p>${s.text}</p>
          ${s.note ? `<p class="note">${s.note}</p>` : ""}
        `).join("")}
        ${p.results ? `
          <h4>${p.resultsLabel || "The Results"}</h4>
          <ul class="results">${p.results.map(r => `<li>${r}</li>`).join("")}</ul>
        ` : ""}
        ${p.media ? `
          <h4>The Work</h4>
          <div class="media-gallery">${p.media.map(mediaItem).join("")}</div>
        ` : ""}
      </div>`;
    lastFocus = document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    panel.scrollTop = 0;
    modal.querySelector(".modal-close").focus();
  };

  const close = () => {
    if (!modal.classList.contains("open")) return;
    content.querySelectorAll("video").forEach(v => v.pause());
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  };

  grid.addEventListener("click", e => {
    const card = e.target.closest(".project");
    if (card) open(+card.dataset.index);
  });
  grid.addEventListener("keydown", e => {
    const card = e.target.closest(".project");
    if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(+card.dataset.index); }
  });
  modal.querySelector(".modal-close").addEventListener("click", close);
  modal.querySelector(".modal-backdrop").addEventListener("click", close);
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}
