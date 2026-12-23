/* ============================================================
   GALERI — MTs Prof. YPI Syahda
   Baca window.dataFoto (dari script/data-foto.js)
   ============================================================ */

(function () {
  const BASE = window.dataFotoBase || "images";
  const DATA = window.dataFoto || {};

  let activeYear = null;
  let currentList = [];
  let lightboxIndex = 0;

  const tabsEl   = document.getElementById("yearTabs");
  const gridEl   = document.getElementById("galeriGrid");
  const metaEl   = document.getElementById("galeriMeta");
  const stateEl  = document.getElementById("galeriState");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  /* ===== Urutkan tahun terbaru ===== */
  function getYears() {
    return Object.keys(DATA).map(Number).sort((a, b) => b - a);
  }

  /* ===== Render tab ===== */
  function renderTabs() {
    tabsEl.innerHTML = "";
    getYears().forEach(year => {
      const btn = document.createElement("button");
      btn.className = "year-tab";
      btn.textContent = year;
      btn.dataset.year = year;
      btn.addEventListener("click", () => selectYear(year));
      tabsEl.appendChild(btn);
    });
  }

  /* ===== State ===== */
  function showState(html) {
    stateEl.innerHTML = html;
    stateEl.style.display = "block";
    gridEl.style.display = "none";
    metaEl.textContent = "";
  }
  function hideState() {
    stateEl.style.display = "none";
    gridEl.style.display = "grid";
  }

  /* ===== Render grid ===== */
  function renderGrid(urls, year) {
    gridEl.innerHTML = "";
    if (!urls.length) {
      showState(`
        <div class="empty-icon">📷</div>
        <div>Belum ada foto untuk tahun <strong>${year}</strong>.</div>
      `);
      return;
    }
    hideState();

    urls.forEach((url, idx) => {
      const item = document.createElement("div");
      item.className = "galeri-item";
      item.style.animationDelay = `${Math.min(idx * 0.04, 0.6)}s`;

      const img = document.createElement("img");
      img.src = url;
      img.alt = `Foto ${idx + 1} — ${year}`;
      img.loading = "lazy";
      img.onerror = () => { item.style.display = "none"; };

      item.appendChild(img);
      item.addEventListener("click", () => openLightbox(urls, idx, year));
      gridEl.appendChild(item);
    });

    metaEl.innerHTML = `Menampilkan <strong>${urls.length}</strong> foto — tahun <strong>${year}</strong>`;
  }

  /* ===== Pilih tahun ===== */
  function selectYear(year) {
    activeYear = year;
    document.querySelectorAll(".year-tab").forEach(b => {
      b.classList.toggle("active", Number(b.dataset.year) === year);
    });

    const files = DATA[year] || [];
    const urls = files.map(f => `${BASE}/${year}/${f}`);
    currentList = urls;
    renderGrid(urls, year);
  }

  /* ===== Lightbox ===== */
  function openLightbox(list, index, year) {
    currentList = list;
    lightboxIndex = index;
    updateLightbox(year);
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }
  function updateLightbox(year) {
    const url = currentList[lightboxIndex];
    lightboxImg.src = url;
    lightboxCaption.textContent =
      `Foto ${lightboxIndex + 1} dari ${currentList.length} — ${year || activeYear}`;
  }
  function nextLightbox() {
    lightboxIndex = (lightboxIndex + 1) % currentList.length;
    updateLightbox();
  }
  function prevLightbox() {
    lightboxIndex = (lightboxIndex - 1 + currentList.length) % currentList.length;
    updateLightbox();
  }

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxNext").addEventListener("click", nextLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", prevLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextLightbox();
    if (e.key === "ArrowLeft") prevLightbox();
  });

  /* ===== Menu mobile ===== */
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("nav");
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    nav.classList.toggle("active");
  });

  /* ===== Init ===== */
  renderTabs();
  const years = getYears();
  if (years.length) selectYear(years[0]);
  else showState(`<div class="empty-icon">📷</div><div>Belum ada data galeri.</div>`);
})();