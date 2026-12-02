/* Dynamic mid-roll calculator. Rate card: $35 CAD CPM, $5,000 CAD minimum.
   Worked example from the deck: 250,000 impressions = $8,750 CAD. */
(function () {
  const CPM = 35;
  const MIN_SPEND = 5000;
  const MAX_IMPRESSIONS = 50000000;
  const EMAIL = "canadianinvestorpod@gmail.com";

  const impressionsInput = document.getElementById("impressions");
  const spendInput = document.getElementById("spend");
  const rangeInput = document.getElementById("impression-range");
  const quote = document.getElementById("quote");
  const quoteValue = document.getElementById("quote-value");
  const quoteDetail = document.getElementById("quote-detail");
  const quoteStatus = document.getElementById("quote-status");
  const quoteShow = document.getElementById("quote-show");
  const formatNote = document.getElementById("format-note");
  const applyMin = document.getElementById("apply-min");
  const form = document.getElementById("calculator");

  function roundSpend(impressions) {
    return Math.round((impressions * CPM / 1000) * 100) / 100;
  }

  function minimumImpressions() {
    let n = Math.floor((MIN_SPEND * 1000) / CPM);
    while (roundSpend(n) < MIN_SPEND) n += 1;
    return n;
  }

  const MIN_IMPRESSIONS = minimumImpressions();
  let lastQuote = null;

  function formatInt(n) {
    return new Intl.NumberFormat("en-CA", { maximumFractionDigits: 0 }).format(n);
  }

  function formatCad(amount) {
    const rounded = Math.round(amount * 100) / 100;
    const cents = Math.abs(Math.round(rounded * 100) % 100);
    const formatted = new Intl.NumberFormat("en-CA", {
      minimumFractionDigits: cents ? 2 : 0,
      maximumFractionDigits: 2,
    }).format(rounded);
    return "$" + formatted + " CAD";
  }

  function formatPlain(amount) {
    const rounded = Math.round(amount * 100) / 100;
    const cents = Math.abs(Math.round(rounded * 100) % 100);
    return new Intl.NumberFormat("en-CA", {
      minimumFractionDigits: cents ? 2 : 0,
      maximumFractionDigits: 2,
    }).format(rounded);
  }

  function parseNumber(value) {
    const cleaned = String(value).replace(/[^0-9.]/g, "");
    if (!cleaned || cleaned === ".") return null;
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : null;
  }

  function selected(name) {
    return document.querySelector('input[name="' + name + '"]:checked');
  }

  function updateMailto() {
    const show = selected("show");
    const format = selected("format");
    const lines = [
      "Hello,",
      "",
      "I would like to discuss a 2027 sponsorship with the TCI Podcast Network.",
      "",
    ];
    if (show) lines.push("Show: " + show.dataset.label);
    if (format) lines.push("Format: " + format.dataset.label);
    if (format && format.value === "dynamic" && lastQuote && lastQuote.qualified) {
      lines.push("Impressions: " + formatInt(lastQuote.impressions));
      lines.push("Estimated spend at $35 CAD CPM: " + formatCad(lastQuote.spend));
    }
    if (format && format.value === "dynamic" && lastQuote && !lastQuote.qualified) {
      lines.push("I am looking at dynamic mid-roll. I understand the minimum campaign spend is $5,000 CAD.");
    }
    if (format && format.value !== "dynamic") lines.push("Please share custom pricing.");
    lines.push("", "Thank you.");
    const href = "mailto:" + EMAIL
      + "?subject=" + encodeURIComponent("2027 sponsorship inquiry")
      + "&body=" + encodeURIComponent(lines.join("\n"));
    document.querySelectorAll("[data-mailto]").forEach(function (link) {
      link.href = href;
    });
  }

  function updateContext() {
    const show = selected("show");
    const format = selected("format");
    if (show) {
      quoteShow.hidden = false;
      quoteShow.textContent = show.dataset.label;
    } else {
      quoteShow.hidden = true;
      quoteShow.textContent = "";
    }
    if (format && format.value !== "dynamic") {
      formatNote.hidden = false;
      formatNote.textContent = format.dataset.note;
    } else {
      formatNote.hidden = true;
      formatNote.textContent = "";
    }
    updateMailto();
  }

  function setInvalid(message) {
    lastQuote = null;
    quote.classList.remove("is-ready", "is-below");
    quoteValue.classList.add("is-pending");
    quoteValue.textContent = "Enter a number";
    quoteDetail.textContent = "";
    quoteStatus.textContent = message;
    applyMin.hidden = true;
    updateMailto();
  }

  function render(impressions, spend) {
    const qualified = spend + 0.001 >= MIN_SPEND;
    const quoteSpend = qualified ? spend : roundSpend(MIN_IMPRESSIONS);
    lastQuote = {
      qualified: qualified,
      impressions: impressions,
      spend: spend,
      quoteSpend: quoteSpend,
    };
    quoteValue.classList.remove("is-pending");
    quote.classList.toggle("is-ready", qualified);
    quote.classList.toggle("is-below", !qualified);
    quoteValue.textContent = formatCad(quoteSpend);
    if (qualified) {
      quoteDetail.textContent = formatInt(impressions) + " impressions × $35 CAD / 1,000";
      quoteStatus.textContent = "Meets the $5,000 CAD minimum campaign spend.";
    } else {
      quoteDetail.textContent = "Minimum quote: " + formatInt(MIN_IMPRESSIONS) + " impressions";
      quoteStatus.textContent = "Your entry of " + formatInt(impressions) + " impressions comes to " + formatCad(spend) + ", below the $5,000 CAD minimum campaign spend.";
    }
    applyMin.hidden = qualified;
    const sliderAt = impressions < MIN_IMPRESSIONS
      ? MIN_IMPRESSIONS
      : Math.min(impressions, Number(rangeInput.max));
    rangeInput.value = String(sliderAt);
    rangeInput.setAttribute("aria-valuetext", formatInt(sliderAt) + " impressions, " + formatCad(roundSpend(sliderAt)));
    updateMailto();
  }

  function applyPair(rawImpressions, source) {
    if (!Number.isFinite(rawImpressions) || rawImpressions < 0) {
      setInvalid("Enter a positive number of impressions or a budget in CAD.");
      return;
    }
    const impressions = Math.round(rawImpressions);
    if (impressions > MAX_IMPRESSIONS) {
      setInvalid("Enter up to 50,000,000 impressions.");
      return;
    }
    const spend = roundSpend(impressions);
    if (source !== "impressions") impressionsInput.value = formatInt(impressions);
    if (source !== "spend") spendInput.value = formatPlain(spend);
    render(impressions, spend);
  }

  impressionsInput.addEventListener("input", function () {
    const n = parseNumber(impressionsInput.value);
    if (n == null) {
      if (impressionsInput.value.trim() === "") spendInput.value = "";
      setInvalid("Enter a positive number of impressions or a budget in CAD.");
      return;
    }
    applyPair(Math.round(n), "impressions");
  });

  spendInput.addEventListener("input", function () {
    const spend = parseNumber(spendInput.value);
    if (spend == null) {
      if (spendInput.value.trim() === "") impressionsInput.value = "";
      setInvalid("Enter a positive number of impressions or a budget in CAD.");
      return;
    }
    applyPair(Math.round((spend * 1000) / CPM), "spend");
  });

  function commit(input, fromSpend) {
    const n = parseNumber(input.value);
    if (n == null) return;
    applyPair(fromSpend ? Math.round((n * 1000) / CPM) : Math.round(n), "range");
  }

  impressionsInput.addEventListener("blur", function () { commit(impressionsInput, false); });
  spendInput.addEventListener("blur", function () { commit(spendInput, true); });

  rangeInput.min = String(MIN_IMPRESSIONS);
  rangeInput.max = "2000000";
  rangeInput.step = "1";
  rangeInput.addEventListener("input", function () {
    applyPair(Number(rangeInput.value), "range");
  });
  rangeInput.addEventListener("keydown", function (event) {
    const jumps = { ArrowUp: 1000, ArrowRight: 1000, ArrowDown: -1000, ArrowLeft: -1000, PageUp: 10000, PageDown: -10000 };
    if (!(event.key in jumps)) return;
    event.preventDefault();
    const next = Math.min(Number(rangeInput.max), Math.max(MIN_IMPRESSIONS, Number(rangeInput.value) + jumps[event.key]));
    applyPair(next, "range");
  });

  document.getElementById("preset-min").addEventListener("click", function () {
    applyPair(MIN_IMPRESSIONS, "range");
  });
  document.getElementById("preset-example").addEventListener("click", function () {
    applyPair(250000, "range");
  });
  applyMin.addEventListener("click", function () {
    applyPair(MIN_IMPRESSIONS, "range");
  });

  document.querySelectorAll('input[name="show"], input[name="format"]').forEach(function (input) {
    input.addEventListener("change", updateContext);
  });

  form.addEventListener("submit", function (event) { event.preventDefault(); });

  function setupDock() {
    const dock = document.getElementById("dock");
    const hero = document.getElementById("hero");
    if (!dock || !hero || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(function (entries) {
      const show = !entries[0].isIntersecting;
      dock.hidden = !show;
      document.body.classList.toggle("dock-on", show);
    });
    observer.observe(hero);
  }

  function setupStats() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        animateCount(entry.target);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll("[data-count]").forEach(function (node) { observer.observe(node); });
  }

  function animateCount(node) {
    const target = Number(node.dataset.count);
    const suffix = node.dataset.suffix || "";
    const visual = node.querySelector("[data-visual]");
    if (!visual || !Number.isFinite(target)) return;
    const start = performance.now();
    const duration = 900;
    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      visual.textContent = formatInt(Math.round(target * eased)) + suffix;
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  const initial = parseNumber(impressionsInput.value);
  applyPair(initial == null ? 250000 : Math.round(initial), "range");
  updateContext();
  setupDock();
  setupStats();
})();
