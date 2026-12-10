/* Unlisted Loonie Hour pitch deck. Arrow keys, page keys, and horizontal swipe. Calculator at the bottom. */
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
    if (location.hash !== hash) {
      // Keep the deck path. A bare hash is resolved against <base href="../../"> and would replace the URL with the homepage.
      history.replaceState(null, "", location.pathname + location.search + hash);
    }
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

/* Revenue calculator. Vanilla JS, no dependencies. Illustrative only. */
(function () {
  const root = document.querySelector("[data-calc]");
  if (!root) return;
  const $ = function (name) { return root.querySelector('[data-in="' + name + '"]'); };
  const cad = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
  const num = new Intl.NumberFormat("en-CA");

  function read(name, min, max, fallback) {
    const v = parseFloat($(name).value);
    if (!Number.isFinite(v)) return fallback;
    return Math.min(max, Math.max(min, v));
  }
  function set(name, text) {
    const el = root.querySelector('[data-out="' + name + '"]');
    if (el) el.textContent = text;
  }

  function calc() {
    const podcast = read("podcast", 0, 10000000, 0);
    const youtube = read("youtube", 0, 10000000, 0);
    const episodes = read("episodes", 0, 31, 0);
    const ads = read("ads", 1, 4, 2);
    const cpm = read("cpm", 0, 1000, 0);
    const ytOn = $("ytOn").checked;
    const share = read("share", 0, 100, 70);
    const fill = read("fill", 0, 100, 100);

    const listens = podcast + (ytOn ? youtube : 0);
    const impressions = listens * ads * (fill / 100);
    const gross = impressions / 1000 * cpm;
    const perEp = gross;
    const perMo = gross * episodes;
    const perYr = perMo * 12;
    const showPct = share / 100;

    set("ads", String(ads));
    set("share", share + "%");
    set("fill", fill + "%");
    set("tciShareLbl", (100 - share) + "%");
    set("impr", num.format(Math.round(impressions)));
    set("grossEp", cad.format(perEp));
    set("grossMo", cad.format(perMo));
    set("grossYr", cad.format(perYr));
    set("showEp", cad.format(perEp * showPct));
    set("showMo", cad.format(perMo * showPct));
    set("showYr", cad.format(perYr * showPct));
    set("tciEp", cad.format(perEp * (1 - showPct)));
    set("tciMo", cad.format(perMo * (1 - showPct)));
    set("tciYr", cad.format(perYr * (1 - showPct)));
    set("showLbl", "Loonie Hour " + share + "%");
    set("tciLbl", "TCI " + (100 - share) + "%");
    const bs = root.querySelector(".b-show");
    const bt = root.querySelector(".b-tci");
    if (bs) bs.style.width = share + "%";
    if (bt) bt.style.width = (100 - share) + "%";
  }

  root.addEventListener("input", calc);
  root.addEventListener("change", calc);
  /* Keep slider drags and number entry from turning slides. */
  ["touchstart", "touchend"].forEach(function (t) {
    root.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true });
  });
  calc();
})();
