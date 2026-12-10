/* Unlisted CountryWide Homes pitch deck. Arrow keys, page keys, and horizontal swipe. */
(function () {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const progress = document.querySelector(".progress > span");
  const counter = document.querySelector(".counter");
  const prevBtn = document.querySelector("[data-prev]");
  const nextBtn = document.querySelector("[data-next]");
  let index = -1;

  function go(next) {
    const n = Math.max(0, Math.min(slides.length - 1, next));
    if (n === index) return;
    index = n;
    slides.forEach(function (slide, i) {
      const on = i === index;
      slide.classList.toggle("is-active", on);
      slide.setAttribute("aria-hidden", on ? "false" : "true");
      if (on) slide.removeAttribute("inert");
      else slide.setAttribute("inert", "");
      if (on) slide.scrollTop = 0;
    });
    if (progress) progress.style.width = ((index + 1) / slides.length) * 100 + "%";
    if (counter) counter.textContent = (index + 1) + " / " + slides.length;
    const hash = "#" + (index + 1);
    if (location.hash !== hash) history.replaceState(null, "", hash);
  }

  function fromHash() {
    const n = parseInt(String(location.hash || "#1").replace(/^#/, ""), 10);
    go(Number.isFinite(n) ? n - 1 : 0);
  }

  document.addEventListener("keydown", function (event) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    const tag = event.target && event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (event.target && event.target.isContentEditable) return;
    const nextKeys = ["ArrowRight", "ArrowDown", "PageDown", " ", "Spacebar", "j", "J"];
    const prevKeys = ["ArrowLeft", "ArrowUp", "PageUp", "Backspace", "k", "K"];
    if ((event.key === " " || event.key === "Spacebar") && (tag === "A" || tag === "BUTTON")) return;
    if (nextKeys.indexOf(event.key) !== -1) {
      event.preventDefault();
      go(index + 1);
    } else if (prevKeys.indexOf(event.key) !== -1) {
      event.preventDefault();
      go(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      go(0);
    } else if (event.key === "End") {
      event.preventDefault();
      go(slides.length - 1);
    }
  });

  let startX = null;
  let startY = null;
  document.addEventListener("touchstart", function (event) {
    const touch = event.changedTouches && event.changedTouches[0];
    if (!touch) return;
    startX = touch.clientX;
    startY = touch.clientY;
  }, { passive: true });
  document.addEventListener("touchend", function (event) {
    const touch = event.changedTouches && event.changedTouches[0];
    if (startX == null || startY == null || !touch) return;
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    startX = null;
    startY = null;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.3) go(index + (dx < 0 ? 1 : -1));
  }, { passive: true });

  if (prevBtn) prevBtn.addEventListener("click", function () { go(index - 1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { go(index + 1); });
  window.addEventListener("hashchange", fromHash);
  fromHash();
})();
