/*
 * Read-only gallery renderer and lightbox preview.
 * Reads exclusively from window.GALLERY_CONFIG (frozen static configuration).
 * Provides no upload, edit, replace, or delete controls.
 */
(function () {
  "use strict";

  const config = window.GALLERY_CONFIG;
  if (!config || !Array.isArray(config.items)) return;

  const items = config.items;
  const panel = document.getElementById("gallery-panel");
  const toggleBtn = document.getElementById("gallery-toggle");
  const welcomeGalleryBtn = document.getElementById("welcome-gallery-btn");
  const closeBtn = document.getElementById("gallery-close");
  const grid = document.getElementById("gallery-grid");
  const titleEl = document.getElementById("gallery-title");
  const subtitleEl = document.getElementById("gallery-subtitle");

  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxBackdrop = lightbox ? lightbox.querySelector(".lightbox-backdrop") : null;
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxAnimate = document.getElementById("lightbox-animate");

  let activeIndex = -1;

  if (titleEl && config.title) titleEl.textContent = config.title;
  if (subtitleEl && config.subtitle) subtitleEl.textContent = config.subtitle;

  function openGallery() {
    if (!panel) return;
    panel.hidden = false;
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
  }

  function closeGallery() {
    if (!panel) return;
    panel.hidden = true;
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
  }

  function animateItem(item) {
    if (!item || !window.AnimatedASCII || typeof window.AnimatedASCII.loadPortrait !== "function") return;
    closeLightbox();
    closeGallery();
    window.AnimatedASCII.loadPortrait(item.src, item.settings);
  }

  function renderLightbox(index) {
    if (!lightbox || items.length === 0) return;
    activeIndex = (index + items.length) % items.length;
    const item = items[activeIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt || item.title || "";
    lightboxTitle.textContent = item.title || "";
    lightboxCaption.textContent = item.caption || "";
    lightboxCounter.textContent = `${activeIndex + 1} / ${items.length}`;
    if (lightboxPrev) lightboxPrev.disabled = items.length <= 1;
    if (lightboxNext) lightboxNext.disabled = items.length <= 1;
    lightbox.hidden = false;
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    activeIndex = -1;
  }

  function renderGallery() {
    if (!grid) return;
    grid.innerHTML = "";

    if (items.length === 0) {
      const empty = document.createElement("p");
      empty.className = "gallery-empty";
      empty.textContent = "No photographs configured in this gallery yet.";
      grid.appendChild(empty);
      return;
    }

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const card = document.createElement("article");
      card.className = "gallery-card";
      card.setAttribute("role", "listitem");

      const previewBtn = document.createElement("button");
      previewBtn.type = "button";
      previewBtn.className = "gallery-thumb-btn";
      previewBtn.setAttribute("aria-label", `Preview ${item.title || "photograph"}`);
      previewBtn.addEventListener("click", () => renderLightbox(i));

      const frame = document.createElement("div");
      frame.className = "gallery-thumb-frame";

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || item.title || "";
      img.loading = "lazy";
      img.decoding = "async";
      img.draggable = false;
      img.addEventListener("error", () => {
        frame.classList.add("is-broken");
      });

      frame.appendChild(img);
      previewBtn.appendChild(frame);

      const meta = document.createElement("div");
      meta.className = "gallery-card-meta";

      const title = document.createElement("h3");
      title.className = "gallery-card-title";
      title.textContent = item.title || "Untitled";

      const actions = document.createElement("div");
      actions.className = "gallery-card-actions";

      const viewBtn = document.createElement("button");
      viewBtn.type = "button";
      viewBtn.className = "gallery-action-btn";
      viewBtn.textContent = "Preview";
      viewBtn.addEventListener("click", () => renderLightbox(i));

      const animBtn = document.createElement("button");
      animBtn.type = "button";
      animBtn.className = "gallery-action-btn is-primary";
      animBtn.textContent = "Animate";
      animBtn.addEventListener("click", () => animateItem(item));

      actions.appendChild(viewBtn);
      actions.appendChild(animBtn);
      meta.appendChild(title);
      if (item.caption) {
        const cap = document.createElement("p");
        cap.className = "gallery-card-caption";
        cap.textContent = item.caption;
        meta.appendChild(cap);
      }
      meta.appendChild(actions);

      card.appendChild(previewBtn);
      card.appendChild(meta);
      grid.appendChild(card);
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      if (panel && panel.hidden) openGallery();
      else closeGallery();
    });
  }
  if (welcomeGalleryBtn) welcomeGalleryBtn.addEventListener("click", openGallery);
  if (closeBtn) closeBtn.addEventListener("click", closeGallery);
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => renderLightbox(activeIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => renderLightbox(activeIndex + 1));
  if (lightboxAnimate) {
    lightboxAnimate.addEventListener("click", () => {
      if (activeIndex >= 0 && items[activeIndex]) animateItem(items[activeIndex]);
    });
  }

  window.addEventListener("keydown", (e) => {
    if (lightbox && !lightbox.hidden) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") renderLightbox(activeIndex - 1);
      else if (e.key === "ArrowRight") renderLightbox(activeIndex + 1);
      return;
    }
    if (panel && !panel.hidden && e.key === "Escape") {
      closeGallery();
    }
  });

  renderGallery();
})();
