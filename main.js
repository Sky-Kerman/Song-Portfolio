(() => {
  const y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());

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
})();
