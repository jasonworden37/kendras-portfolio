// ============================================
// Kendra Worden — Portfolio interactions
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  // ---- Footer year ----
  document.querySelectorAll("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));

  // ---- Active nav link ----
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });

  // ---- Header border on scroll ----
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---- Mobile nav ----
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open);
    });
  }

  // ---- Reveal on scroll ----
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  // ---- Count-up stats ----
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const dur = 1400;
      const tick = now => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach(el => countIO.observe(el));

  // ---- Work page ----
  if (document.querySelector(".work-grid")) initWork();
});

// ============================================
// Work page: render projects, filters, modal
// ============================================
function initWork() {
  const grid = document.querySelector(".work-grid");
  const projects = window.PROJECTS || [];

  grid.innerHTML = projects.map((p, i) => `
    <article class="project reveal ${i % 2 ? "reveal-d1" : ""}" data-cat="${p.category}" data-index="${i}" tabindex="0" role="button" aria-label="Open case study: ${p.title}">
      <div class="project-media">
        ${p.image
          ? `<img class="project-cover" src="${p.image}" alt="${p.title}">`
          : `<div class="project-cover ${p.cover}">${p.coverText || p.client}</div>`}
      </div>
      <div class="project-meta">
        <h3>${p.title}</h3>
        <span class="project-cat">${p.categoryLabel}</span>
      </div>
      <p>${p.summary}</p>
    </article>
  `).join("");

  // Re-observe newly added reveal elements
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  grid.querySelectorAll(".reveal").forEach(el => io.observe(el));

  // Filters
  document.querySelectorAll(".filter").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter;
      grid.querySelectorAll(".project").forEach(card => {
        card.classList.toggle("hidden", f !== "all" && card.dataset.cat !== f);
      });
    });
  });

  // Modal
  const modal = document.querySelector(".modal");
  const panel = modal.querySelector(".modal-content");

  const open = i => {
    const p = projects[i];
    panel.innerHTML = `
      <div class="modal-hero ${p.cover}">${p.coverText || p.client}</div>
      <div class="modal-body">
        <span class="eyebrow">${p.categoryLabel}</span>
        <h2>${p.title}</h2>
        <p>${p.summary}</p>
        <div class="modal-facts">
          <div><span>Client</span>${p.client}</div>
          <div><span>Role</span>${p.role}</div>
          <div><span>Year</span>${p.year}</div>
        </div>
        <h4>The Challenge</h4>
        <p>${p.challenge}</p>
        <h4>The Insight</h4>
        <p>${p.insight}</p>
        <h4>The Strategy</h4>
        <p>${p.strategy}</p>
        <h4>The Results</h4>
        <div class="results">
          ${p.results.map(r => `<div class="result"><strong>${r.num}</strong><span>${r.label}</span></div>`).join("")}
        </div>
      </div>`;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    modal.querySelector(".modal-panel").scrollTop = 0;
    modal.querySelector(".modal-close").focus();
  };

  const close = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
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
