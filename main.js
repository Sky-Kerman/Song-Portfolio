(() => {
  const y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());

  // Active section highlight on the homepage nav buttons
  const buttons = Array.from(document.querySelectorAll('.nav-buttons a[href^="#"]'));
  const sections = buttons
    .map(a => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (buttons.length && sections.length) {
    const setActive = (id) => {
      buttons.forEach(b => b.classList.toggle("is-active", b.getAttribute("href") === "#" + id));
    };

    const obs = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a,b) => (b.intersectionRatio - a.intersectionRatio))[0];
      if (visible?.target?.id) setActive(visible.target.id);
    }, { threshold: [0.25, 0.45, 0.6] });

    sections.forEach(s => obs.observe(s));
  }

  // =========================
  // Project gallery carousel
  // =========================
  const carousels = Array.from(document.querySelectorAll(".carousel[data-images]"));

  carousels.forEach((carousel) => {
    const rawImages = carousel.getAttribute("data-images") || "";
    const images = rawImages.split(",").map(s => s.trim()).filter(Boolean);
    if (!images.length) return;

    // Captions: separated by "||" so captions can include commas safely
    const rawCaptions = carousel.getAttribute("data-captions") || "";
    const captions = rawCaptions
      .split("||")
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const imgEl = carousel.querySelector(".carousel-img");
    const prevBtn = carousel.querySelector(".carousel-btn.prev");
    const nextBtn = carousel.querySelector(".carousel-btn.next");
    const counterEl = carousel.querySelector(".carousel-counter");
    const dotsWrap = carousel.querySelector(".carousel-dots");
    const captionEl = carousel.querySelector(".carousel-caption");

    if (!imgEl) return;

    let idx = 0;
    let dots = [];

    const buildDots = () => {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = "";
      dots = images.map((_, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "carousel-dot";
        b.setAttribute("aria-label", `Go to image ${i + 1}`);
        b.addEventListener("click", () => {
          idx = i;
          render();
        });
        dotsWrap.appendChild(b);
        return b;
      });
    };

    const render = () => {
      imgEl.src = images[idx];
      imgEl.alt = `Gallery image ${idx + 1}`;
      if (counterEl) counterEl.textContent = `${idx + 1} / ${images.length}`;

      if (dots.length) {
        dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
      }

      if (captionEl) {
        captionEl.textContent = captions[idx] || "";
      }
    };

    const prev = () => { idx = (idx - 1 + images.length) % images.length; render(); };
    const next = () => { idx = (idx + 1) % images.length; render(); };

    prevBtn?.addEventListener("click", prev);
    nextBtn?.addEventListener("click", next);

    // Arrow keys (only when carousel is on screen)
    window.addEventListener("keydown", (e) => {
      const rect = carousel.getBoundingClientRect();
      const onScreen = rect.bottom > 0 && rect.top < window.innerHeight;
      if (!onScreen) return;

      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    });

    buildDots();
    render();
  });
})();
