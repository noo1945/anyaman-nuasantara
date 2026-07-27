/* ============ Ikon garis sederhana per kategori produk ============ */
const ICONS = {
  bag: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 18h24l-2 22H14L12 18Z"/><path d="M17 18v-4a7 7 0 0 1 14 0v4"/></svg>',
  wallet: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="14" width="34" height="24" rx="3"/><path d="M7 21h34"/><circle cx="33" cy="28" r="2.4" fill="currentColor" stroke="none"/></svg>',
  basket: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 20h30l-3 18H12L9 20Z"/><path d="M9 20 15 9h18l6 11"/><path d="M20 20v14M28 20v14"/></svg>',
  dome: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 32a16 16 0 0 1 32 0"/><rect x="6" y="32" width="36" height="4" rx="1"/><path d="M24 8v6"/></svg>',
  mat: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="12" width="36" height="24" rx="2"/><path d="M6 18h36M6 24h36M6 30h36"/></svg>',
  lamp: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M24 6v6"/><path d="M14 18c0-6 4.5-6 10-6s10 0 10 6l3 10H11l3-10Z"/><path d="M21 28v10M27 28v10"/></svg>',
  sun: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="24" r="8"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M9 9l4 4M35 35l4 4M39 9l-4 4M13 35l-4 4"/></svg>',
  hat: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="24" cy="30" rx="18" ry="5"/><path d="M14 30c0-9 4-17 10-17s10 8 10 17"/></svg>',
  bracelet: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="24" r="14"/><path d="M14 18l20 12M14 30l20-12"/></svg>'
};

/* ============ Render kartu produk ============ */
function renderProductCard(p) {
  return `
    <article class="tag-card reveal" data-kategori="${p.kategori}">
      <div class="tag-icon">${ICONS[p.icon] || ""}</div>
      <span class="tag-cat">${p.kategori}</span>
      <h3>${p.nama}</h3>
      <p>${p.deskripsi}</p>
      <div class="tag-price">${formatRupiah(p.harga)}</div>
    </article>`;
}

function renderGrid(containerId, list) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = list.map(renderProductCard).join("");
  observeReveals();
}

/* ============ Filter kategori (halaman katalog) ============ */
function initFilter() {
  const bar = document.getElementById("filterBar");
  const grid = document.getElementById("productGrid");
  if (!bar || !grid) return;

  const kategori = ["Semua", ...new Set(PRODUCTS.map(p => p.kategori))];
  bar.innerHTML = kategori.map((k, i) =>
    `<button class="filter-btn" data-k="${k}" aria-pressed="${i === 0}">${k}</button>`
  ).join("");

  renderGrid("productGrid", PRODUCTS);

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    bar.querySelectorAll(".filter-btn").forEach(b => b.setAttribute("aria-pressed", "false"));
    btn.setAttribute("aria-pressed", "true");
    const k = btn.dataset.k;
    const list = k === "Semua" ? PRODUCTS : PRODUCTS.filter(p => p.kategori === k);
    renderGrid("productGrid", list);
  });
}

/* ============ Nav mobile toggle ============ */
function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

/* ============ Reveal on scroll ============ */
function observeReveals() {
  const items = document.querySelectorAll(".reveal:not(.in)");
  if (!("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(el => io.observe(el));
}

/* ============ Form kontak (statis, tanpa backend) ============ */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    note.textContent = "Terima kasih! Ini adalah website statis demo — pesan belum benar-benar terkirim. Hubungi kami langsung lewat WhatsApp atau email di samping.";
    note.style.display = "block";
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initFilter();
  initContactForm();
  observeReveals();

  // render preview produk di beranda (jika ada wadahnya)
  if (document.getElementById("homeProductPreview")) {
    renderGrid("homeProductPreview", PRODUCTS.slice(0, 3));
  }
});
