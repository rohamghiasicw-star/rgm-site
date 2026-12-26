/* One moment of motion on the page: the months in each calls and leads chart stand up
   in order when the charts come into view. It is armed on the first scroll and
   only for a chart still below the screen, so with no script, no scroll or
   reduced motion the charts are simply there. */
(function () {
  "use strict";
  if (!("IntersectionObserver" in window)) { return; }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { return; }
  var parts = Array.prototype.slice.call(document.querySelectorAll(".ch"));
  window.addEventListener("scroll", function () {
    parts.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) { return; }
      el.classList.add("arm");
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) { return; }
        io.disconnect();
        el.classList.add("run");
      }, { rootMargin: "0px 0px -18% 0px" });
      io.observe(el);
    });
  }, { once: true, passive: true });
})();
