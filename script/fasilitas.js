/* ============================================================
   FASILITAS — MTs Prof. YPI Syahda
   Baca window.dataFasilitas (array objek: foto + nama)
   ============================================================ */

(function () {
  const BASE = window.dataFasilitasBase || "images/fasilitas";
  const DATA = window.dataFasilitas || [];

  let currentList = [];
  let lightboxIndex = 0;

  const gridEl      = document.getElementById("fasilitasGrid");
  const stateEl     = document.getElementById("fasilitasState");
  const lightbox    = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  /* ===== Tampilkan state kosong ===== */
  function showEmpty(msg) {
    stateEl.innerHTML = `
      <div class="empty-icon">🏫</div>
      <div>${msg}</div>
    `;
    stateEl.style.display = "block";
    gridEl.style.display = "none";
  }

  /* ===== Render grid ===== */
  function renderGrid(items) {
    gridEl.innerHTML = "";

    if (!items.length) {
      showEmpty("Belum ada data fasilitas.");
      return;
    }

    items.forEach((item, idx) => {
      const url = `${BASE}/${item.foto}`;
      const nama = item.nama || "Fasilitas";

      const card = document.createElement("div");
      card.className = "fasilitas-card";
      card.style.animationDelay = `${Math.min(idx * 0.04, 0.6)}s`;

      const thumb = document.createElement("div");
      thumb.className = "fasilitas-thumb";

      const img = document.createElement("img");
      img.src = url;
      img.alt = nama;
      img.loading = "lazy";
      img.onerror = () => { card.style.display = "none"; };

      thumb.appendChild(img);

      const nameBox = document.createElement("div");
      nameBox.className = "fasilitas-name";
      nameBox.textContent = nama;

      card.appendChild(thumb);
      card.appendChild(nameBox);

      thumb.addEventListener("click", () => openLightbox(items, idx));

      gridEl.appendChild(card);
    });
  }

  /* ===== Lightbox ===== */
  function openLightbox(items, index) {
    currentList = items;
    lightboxIndex = index;
    updateLightbox();
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  function updateLightbox() {
    const item = currentList[lightboxIndex];
    if (!item) return;
    lightboxImg.src = `${BASE}/${item.foto}`;
    lightboxCaption.textContent =
      `${item.nama || "Fasilitas"} — ${lightboxIndex + 1} / ${currentList.length}`;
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
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("navbar");
  const navOverlay = document.querySelector(".nav-overlay");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("active");
      nav.classList.toggle("active");
    });

    if (navOverlay) {
      navOverlay.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.classList.remove("active");
      });
    }

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.classList.remove("active");
      });
    });
  }

  /* ===== Init ===== */
  renderGrid(DATA);
})();