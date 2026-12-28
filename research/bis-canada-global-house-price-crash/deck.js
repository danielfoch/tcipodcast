(() => {
  const D = window.DECK_DATA || {};
  const compact = () => innerWidth < 760;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const C = {
    text: "#fdf7ee", muted: "#b4c7d4", grid: "rgba(159,182,198,.16)",
    teal: "#3fb8cc", red: "#ff5a69", amber: "#f2b84b", pale: "rgba(159,182,198,.42)"
  };
  const fmt = (v, d = 0) => Number(v).toLocaleString("en-CA", { minimumFractionDigits: d, maximumFractionDigits: d });
  const tickSize = () => compact() ? 12 : 15;
  const titleFont = () => ({ size: compact() ? 13 : 16, weight: "600" });

  const valueLabels = {
    id: "valueLabels",
    afterDatasetsDraw(chart) {
      const options = chart.options.plugins.valueLabels;
      if (!options || !options.display) return;
      const horizontal = chart.options.indexAxis === "y";
      const ctx = chart.ctx;
      ctx.save();
      ctx.fillStyle = C.text;
      ctx.font = `700 ${compact() ? 12 : 14}px "DM Sans"`;
      chart.data.datasets.forEach((dataset, datasetIndex) => {
        const meta = chart.getDatasetMeta(datasetIndex);
        if (meta.hidden) return;
        meta.data.forEach((element, index) => {
          const value = dataset.data[index];
          if (value == null) return;
          const displayValue = dataset.displayValues?.[index];
          let label = displayValue ?? String(value);
          if (displayValue == null && options.mode === "pct") label = `${value > 0 ? "+" : ""}${fmt(value, options.decimals ?? 1)}%`;
          if (displayValue == null && options.mode === "num") label = fmt(value, options.decimals ?? 2);
          if (displayValue == null && options.mode === "cad") label = `$${fmt(value)}`;
          ctx.textAlign = horizontal ? "left" : "center";
          ctx.textBaseline = horizontal ? "middle" : (value < 0 ? "top" : "bottom");
          const x = horizontal ? Math.min(element.x, element.base) + 8 : element.x;
          const y = horizontal ? element.y : (value < 0 ? element.y + 6 : element.y - 7);
          ctx.fillText(label, x, y);
        });
      });
      ctx.restore();
    }
  };
  const guide = {
    id: "guide",
    beforeDatasetsDraw(chart) {
      const options = chart.options.plugins.guide;
      if (!options) return;
      const ctx = chart.ctx;
      const area = chart.chartArea;
      ctx.save();
      (options.lines || []).forEach(item => {
        const scale = chart.scales[item.axis || "x"];
        if (!scale) return;
        const pixel = scale.getPixelForValue(item.value);
        ctx.strokeStyle = item.color || C.amber;
        ctx.lineWidth = item.width || 2;
        ctx.setLineDash(item.dash || [6, 5]);
        ctx.beginPath();
        if ((item.axis || "x") === "x") {
          ctx.moveTo(pixel, area.top);
          ctx.lineTo(pixel, area.bottom);
        } else {
          ctx.moveTo(area.left, pixel);
          ctx.lineTo(area.right, pixel);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = item.color || C.amber;
        ctx.font = `700 ${compact() ? 11 : 13}px "DM Sans"`;
        ctx.textAlign = item.align === "right" ? "right" : "left";
        ctx.textBaseline = "bottom";
        const labelX = item.align === "right" ? area.right - 6 : area.left + 6;
        ctx.fillText(item.label, labelX, pixel - 4 - (item.offset || 0));
      });
      ctx.restore();
    }
  };
  Chart.register(valueLabels, guide);
  Chart.defaults.font.family = '"DM Sans", Arial, sans-serif';
  Chart.defaults.color = C.muted;
  if (reduce) Chart.defaults.animation = false;

  const common = (extra = {}) => ({
    responsive: true,
    maintainAspectRatio: false,
    animation: reduce ? false : { duration: 650 },
    layout: { padding: { top: 28, right: compact() ? 18 : 28, bottom: 8, left: 4 } },
    plugins: {
      legend: { display: false, labels: { color: C.text, font: { size: compact() ? 12 : 14 } } },
      tooltip: { enabled: true },
      valueLabels: { display: false },
      guide: null
    },
    ...extra
  });

  const axis = (text) => ({ display: true, text, color: C.muted, font: titleFont() });

  const charts = {
    worldYoy: () => ({
      type: "bar",
      data: {
        labels: D.worldYoy.labels,
        datasets: [{
          label: "World real house prices, year over year (%)",
          data: D.worldYoy.values,
          backgroundColor: D.worldYoy.values.map(v => v < 0 ? C.red : C.teal),
          borderWidth: 0,
          borderRadius: 3,
          maxBarThickness: compact() ? 18 : 28
        }]
      },
      options: common({
        plugins: {
          legend: { display: false },
          tooltip: { enabled: true },
          valueLabels: { display: false },
          guide: { lines: [{ axis: "y", value: 0, label: "0% year over year", color: C.muted }] }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: C.text, maxRotation: 0, autoSkip: true, maxTicksLimit: compact() ? 6 : 10, font: { size: tickSize(), weight: "600" } }, title: axis("Quarter") },
          y: { grid: { color: C.grid }, ticks: { color: C.muted, callback: v => `${v}%`, font: { size: tickSize() } }, title: axis("Year-over-year change (%)") }
        }
      })
    }),
    ranking: () => ({
      type: "bar",
      data: {
        labels: D.ranking.labels.map((label, i) => {
          const short = compact()
            ? ({ "New Zealand": "NZ", "Hong Kong": "HK", "United Kingdom": "UK", "United States": "US", "Finland": "Finland" }[label] || label)
            : label;
          return short + "  " + D.ranking.display[i];
        }),
        datasets: [{
          data: D.ranking.values.map(v => Math.abs(v)),
          backgroundColor: D.ranking.labels.map(l => l === "Canada" ? C.red : C.pale),
          borderWidth: 0,
          borderRadius: 3,
          maxBarThickness: compact() ? 22 : 36
        }]
      },
      options: common({
        indexAxis: "y",
        layout: { padding: { top: 12, right: compact() ? 16 : 28, bottom: 6, left: 4 } },
        plugins: { legend: { display: false }, tooltip: { enabled: true }, valueLabels: { display: false }, guide: null },
        scales: {
          x: { min: 0, max: 36, grid: { color: C.grid }, ticks: { color: C.muted, callback: v => `${v}%`, font: { size: tickSize() } }, title: axis("Real drop from peak (%)") },
          y: { grid: { display: false }, ticks: { autoSkip: false, color: C.text, font: { size: compact() ? 12 : 15, weight: "600" } } }
        }
      })
    }),
    canadaUs: () => ({
      type: "bar",
      data: {
        labels: ["Canada", "United States"],
        datasets: [{
          data: [-31.02, -3.47],
          displayValues: ["-31.02%", "-3.47%"],
          backgroundColor: [C.red, C.teal],
          borderWidth: 0,
          borderRadius: 4,
          maxBarThickness: compact() ? 70 : 120
        }]
      },
      options: common({
        plugins: { legend: { display: false }, tooltip: { enabled: true }, valueLabels: { display: true, mode: "pct", decimals: 2 }, guide: null },
        scales: {
          x: { grid: { display: false }, ticks: { color: C.text, font: { size: compact() ? 13 : 16, weight: "700" } }, title: axis("Country") },
          y: { min: -42, max: 4, grid: { color: C.grid }, ticks: { color: C.muted, callback: v => `${v}%`, font: { size: tickSize() } }, title: axis("Real house price change (%)") }
        }
      })
    }),
    chinaCanada: () => ({
      type: "bar",
      data: {
        labels: ["Canada", "China"],
        datasets: [
          { label: "Nominal change (%)", data: [-20.28, -23.24], backgroundColor: C.teal, borderWidth: 0, borderRadius: 3, maxBarThickness: compact() ? 36 : 64 },
          { label: "Real change (%)", data: [-31.02, -25.92], backgroundColor: C.red, borderWidth: 0, borderRadius: 3, maxBarThickness: compact() ? 36 : 64 }
        ]
      },
      options: common({
        plugins: {
          legend: { display: true, labels: { color: C.text, font: { size: compact() ? 12 : 14 } } },
          tooltip: { enabled: true },
          valueLabels: { display: true, mode: "pct", decimals: 2 },
          guide: null
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: C.text, font: { size: compact() ? 13 : 16, weight: "700" } }, title: axis("Country") },
          y: { min: -42, max: 6, grid: { color: C.grid }, ticks: { color: C.muted, callback: v => `${v}%`, font: { size: tickSize() } }, title: axis("Change from peak (%)") }
        }
      })
    }),
    chinaNom: () => ({
      type: "line",
      data: {
        labels: D.chinaNom.labels,
        datasets: [{
          label: "China nominal index, 2010 = 100",
          data: D.chinaNom.values,
          borderColor: C.teal,
          backgroundColor: "rgba(63,184,204,.16)",
          borderWidth: 3,
          pointRadius: 0,
          tension: 0.15,
          fill: false
        }]
      },
      options: common({
        plugins: {
          legend: { display: false },
          tooltip: { enabled: true },
          valueLabels: { display: false },
          guide: { lines: [
            { axis: "y", value: 145.91, label: "Peak 145.91, Q3 2021", color: C.amber },
            { axis: "y", value: 112.01, label: "Q3 2026: 112.01", color: C.red }
          ] }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: C.text, maxRotation: 0, autoSkip: true, maxTicksLimit: compact() ? 6 : 10, font: { size: tickSize() } }, title: axis("Quarter") },
          y: { grid: { color: C.grid }, ticks: { color: C.muted, font: { size: tickSize() } }, title: axis("Nominal index, 2010 = 100") }
        }
      })
    }),
    chinaReal: () => ({
      type: "line",
      data: {
        labels: D.chinaReal.labels,
        datasets: [{
          label: "China real index, 2010 = 100",
          data: D.chinaReal.values,
          borderColor: C.red,
          borderWidth: 3,
          pointRadius: 0,
          tension: 0.15
        }]
      },
      options: common({
        plugins: {
          legend: { display: false },
          tooltip: { enabled: true },
          valueLabels: { display: false },
          guide: { lines: [
            { axis: "y", value: 87.95, label: "Q2 2005: 87.95", color: C.amber, align: "left" },
            { axis: "y", value: 83.70, label: "Q3 2026: 83.70", color: C.red, align: "right" }
          ] }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: C.text, maxRotation: 0, autoSkip: true, maxTicksLimit: compact() ? 6 : 10, font: { size: tickSize() } }, title: axis("Quarter") },
          y: { grid: { color: C.grid }, ticks: { color: C.muted, font: { size: tickSize() } }, title: axis("Real index, 2010 = 100") }
        }
      })
    }),
    canadaRound: () => ({
      type: "line",
      data: {
        labels: D.canadaRound.labels,
        datasets: [
          { label: "Canada real index", data: D.canadaRound.real, borderColor: C.red, borderWidth: 3, pointRadius: 0, tension: 0.15 },
          { label: "Canada nominal index", data: D.canadaRound.nom, borderColor: C.teal, borderWidth: 3, pointRadius: 0, tension: 0.15 }
        ]
      },
      options: common({
        plugins: {
          legend: { display: true, labels: { color: C.text, font: { size: compact() ? 12 : 14 } } },
          tooltip: { enabled: true },
          valueLabels: { display: false },
          guide: { lines: [{ axis: "y", value: 136.86, label: "Real now 136.86", color: C.amber }] }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: C.text, maxRotation: 0, autoSkip: true, maxTicksLimit: compact() ? 6 : 10, font: { size: tickSize() } }, title: axis("Quarter") },
          y: { grid: { color: C.grid }, ticks: { color: C.muted, font: { size: tickSize() } }, title: axis("Index, 2010 = 100") }
        }
      })
    }),
    creaPath: () => ({
      type: "bar",
      data: {
        labels: ["2006 average", "Feb 2022 peak", "Nov 2026"],
        datasets: [{
          data: [276974, 816720, 662124],
          displayValues: ["$276,974", "$816,720", "$662,124"],
          backgroundColor: [C.pale, C.amber, C.red],
          borderWidth: 0,
          borderRadius: 4,
          maxBarThickness: compact() ? 56 : 96
        }]
      },
      options: common({
        layout: { padding: { top: 36, right: 16, bottom: 8, left: 4 } },
        plugins: { legend: { display: false }, tooltip: { enabled: true }, valueLabels: { display: true, mode: "cad" }, guide: null },
        scales: {
          x: { grid: { display: false }, ticks: { color: C.text, font: { size: compact() ? 12 : 15, weight: "700" } }, title: axis("Period") },
          y: { beginAtZero: true, grid: { color: C.grid }, ticks: { color: C.muted, callback: v => `$${fmt(v / 1000)}k`, font: { size: tickSize() } }, title: axis("CREA average price (CAD)") }
        }
      })
    }),
    wages: () => ({
      type: "line",
      data: {
        labels: D.wages.labels,
        datasets: [{
          label: "Average weekly earnings (CAD)",
          data: D.wages.values,
          borderColor: C.teal,
          borderWidth: 3,
          pointRadius: compact() ? 2 : 3,
          tension: 0.15
        }]
      },
      options: common({
        plugins: { legend: { display: false }, tooltip: { enabled: true }, valueLabels: { display: false }, guide: null },
        scales: {
          x: { grid: { display: false }, ticks: { color: C.text, maxRotation: 0, autoSkip: true, maxTicksLimit: compact() ? 6 : 10, font: { size: tickSize() } }, title: axis("Quarter") },
          y: { grid: { color: C.grid }, ticks: { color: C.muted, callback: v => `$${fmt(v)}`, font: { size: tickSize() } }, title: axis("Average weekly earnings (CAD)") }
        }
      })
    }),
    toronto: () => ({
      type: "bar",
      data: {
        labels: ["Detached", "Condo apartment"],
        datasets: [
          { label: "Q1 2022 median (CAD)", data: [1630166, 736750], backgroundColor: C.teal, borderWidth: 0, borderRadius: 3, maxBarThickness: compact() ? 36 : 64 },
          { label: "Q3 2026 median (CAD)", data: [1184000, 551054], backgroundColor: C.red, borderWidth: 0, borderRadius: 3, maxBarThickness: compact() ? 36 : 64 }
        ]
      },
      options: common({
        plugins: {
          legend: { display: true, labels: { color: C.text, font: { size: compact() ? 12 : 14 } } },
          tooltip: { enabled: true },
          valueLabels: { display: !compact(), mode: "cad" },
          guide: null
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: C.text, font: { size: compact() ? 13 : 16, weight: "700" } }, title: axis("Toronto 416 property type") },
          y: { beginAtZero: true, grid: { color: C.grid }, ticks: { color: C.muted, callback: v => `$${fmt(v / 1000)}k`, font: { size: tickSize() } }, title: axis("MLS median sold price (CAD)") }
        }
      })
    }),
    slowFix: () => ({
      type: "line",
      data: {
        labels: D.slowFix.labels,
        datasets: [
          { label: "Canada real index", data: D.slowFix.real, borderColor: C.red, borderWidth: 3, pointRadius: 0, tension: 0.15 },
          { label: "Canada nominal index", data: D.slowFix.nom, borderColor: C.teal, borderWidth: 3, pointRadius: 0, tension: 0.15 }
        ]
      },
      options: common({
        plugins: {
          legend: { display: true, labels: { color: C.text, font: { size: compact() ? 12 : 14 } } },
          tooltip: { enabled: true },
          valueLabels: { display: false },
          guide: null
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: C.text, maxRotation: 0, autoSkip: true, maxTicksLimit: compact() ? 6 : 10, font: { size: tickSize() } }, title: axis("Quarter") },
          y: { grid: { color: C.grid }, ticks: { color: C.muted, font: { size: tickSize() } }, title: axis("Index, 2010 = 100") }
        }
      })
    }),
    rates: () => ({
      type: "bar",
      data: {
        labels: ["BoC policy rate", "5-year fixed, about"],
        datasets: [{
          data: [2.75, 5.0],
          displayValues: ["2.75%", "about 5%"],
          backgroundColor: [C.teal, C.amber],
          borderWidth: 0,
          borderRadius: 4,
          maxBarThickness: compact() ? 70 : 120
        }]
      },
      options: common({
        plugins: { legend: { display: false }, tooltip: { enabled: true }, valueLabels: { display: true }, guide: null },
        scales: {
          x: { grid: { display: false }, ticks: { color: C.text, font: { size: compact() ? 12 : 15, weight: "700" } }, title: axis("Rate") },
          y: { beginAtZero: true, max: 7, grid: { color: C.grid }, ticks: { color: C.muted, callback: v => `${v}%`, font: { size: tickSize() } }, title: axis("Interest rate (%)") }
        }
      })
    })
  };

  let instances = [];
  function draw(slide) {
    instances.forEach(chart => chart.destroy());
    instances = [];
    slide.querySelectorAll("[data-chart]").forEach(host => {
      const factory = charts[host.dataset.chart];
      if (!factory) return;
      instances.push(new Chart(host.querySelector("canvas"), factory()));
    });
  }

  function countUp(slide) {
    slide.querySelectorAll("[data-count]").forEach(el => {
      const target = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals || "0", 10);
      const pre = el.dataset.prefix || "";
      const suf = el.dataset.suffix || "";
      const num = (x) => el.hasAttribute("data-sep")
        ? x.toLocaleString("en-CA", { minimumFractionDigits: dec, maximumFractionDigits: dec })
        : x.toFixed(dec);
      const final = pre + num(target) + suf;
      if (reduce) { el.textContent = final; return; }
      const dur = parseInt(el.dataset.duration || "1200", 10);
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = p < 1 ? pre + num(target * e) + suf : final;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  const slides = [...document.querySelectorAll(".slide")];
  const position = document.getElementById("pos");
  const progress = document.getElementById("pbar");
  let current = 0;
  const fromHash = () => {
    const match = location.hash.match(/^#(\d+)$/);
    return match ? Math.max(0, Math.min(slides.length - 1, Number(match[1]) - 1)) : 0;
  };
  function go(next) {
    next = Math.max(0, Math.min(slides.length - 1, next));
    slides[current]?.classList.remove("on");
    current = next;
    slides[current].classList.add("on");
    slides[current].scrollTop = 0;
    position.textContent = `${current + 1} / ${slides.length}`;
    progress.style.width = `${((current + 1) / slides.length) * 100}%`;
    document.getElementById("prev").disabled = current === 0;
    document.getElementById("next").disabled = current === slides.length - 1;
    history.replaceState(null, "", `#${current + 1}`);
    draw(slides[current]);
    countUp(slides[current]);
  }
  document.getElementById("prev").onclick = () => go(current - 1);
  document.getElementById("next").onclick = () => go(current + 1);
  document.getElementById("nbtn").onclick = () => document.body.classList.toggle("shownotes");
  document.addEventListener("keydown", event => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (["ArrowRight", "PageDown"].includes(event.key) || (event.key === " " && !event.shiftKey)) { event.preventDefault(); go(current + 1); }
    else if (["ArrowLeft", "PageUp"].includes(event.key) || (event.key === " " && event.shiftKey)) { event.preventDefault(); go(current - 1); }
    else if (event.key === "Home") go(0);
    else if (event.key === "End") go(slides.length - 1);
    else if (event.key.toLowerCase() === "n") document.body.classList.toggle("shownotes");
    else if (event.key.toLowerCase() === "c") document.body.classList.toggle("show-cam");
  });
  let startX = 0, startY = 0;
  document.addEventListener("touchstart", event => { startX = event.touches[0].clientX; startY = event.touches[0].clientY; }, { passive: true });
  document.addEventListener("touchend", event => {
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.5) go(current + (dx < 0 ? 1 : -1));
  }, { passive: true });
  addEventListener("hashchange", () => go(fromHash()));
  let resizeTimer;
  addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => draw(slides[current]), 150); });
  go(fromHash());
})();
