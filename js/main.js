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
    ? `<img class="${cls}" src="${p.image}" alt="${p.title}">`
    : `<div class="${cls} ${p.cover}">${p.coverText || p.client}</div>`;

  grid.innerHTML = projects.map((p, i) => `
    <article class="project reveal" data-index="${i}" tabindex="0" role="button" aria-label="Open case study: ${p.title}">
      <div class="project-media">${cover(p, "project-cover")}</div>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
    </article>
  `).join("");

  const modal = document.querySelector(".modal");
  const panel = modal.querySelector(".modal-panel");
  const content = modal.querySelector(".modal-content");
  let lastFocus = null;

  const open = i => {
    const p = projects[i];
    content.innerHTML = `
      ${cover(p, "modal-hero")}
      <div class="modal-body">
        <span class="eyebrow">${p.client} · ${p.year}</span>
        <h2>${p.title}</h2>
        <h4>The Challenge</h4>
        <p>${p.challenge}</p>
        <h4>The Strategy</h4>
        <p>${p.strategy}</p>
        <h4>The Result</h4>
        <p>${p.result}</p>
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
