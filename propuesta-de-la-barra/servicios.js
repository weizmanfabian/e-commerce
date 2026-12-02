(function () {
  // Solo se aceptan estos orígenes: el parámetro nunca se usa como dirección libre.
  var ORIGINS = {
    v1: { href: "mockup-barra.html", label: "Volver a la primera propuesta" },
    v2: { href: "prototipo-v2.html", label: "Volver a la segunda propuesta" },
    v3: { href: "prototipo-v3.html", label: "Volver a la tercera propuesta" }
  };
  var DEFAULT_ORIGIN = "v1";

  var requested = new URLSearchParams(window.location.search).get("desde");
  var originKey = Object.prototype.hasOwnProperty.call(ORIGINS, requested) ? requested : DEFAULT_ORIGIN;
  var origin = ORIGINS[originKey];

  function applyOrigin() {
    document.querySelectorAll("[data-back]").forEach(function (link) {
      link.href = origin.href;
      if (link.hasAttribute("data-back-label")) link.textContent = origin.label;
    });
    document.querySelectorAll("[data-keep-origin]").forEach(function (link) {
      link.href = link.getAttribute("href").split("?")[0] + "?desde=" + originKey;
    });
  }

  function revealOnScroll() {
    var sections = document.querySelectorAll(".reveal");
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      sections.forEach(function (section) { section.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    sections.forEach(function (section) { observer.observe(section); });
  }

  applyOrigin();
  revealOnScroll();
})();
