(() => {
  const D = window.DECK_DATA || {};
  const compact = () => window.innerWidth < 760;
  const INK = '#162d34';
  const MUTED = '#4a636d';
  const GRID = 'rgba(22,45,52,0.12)';

  const valueLabels = {
    id: 'valueLabels',
    afterDatasetsDraw(chart) {
      const opts = chart.options.plugins.valueLabels;
      if (!opts || !opts.display) return;
      const horiz = chart.options.indexAxis === 'y';
      const ctx = chart.ctx;
      ctx.save();
      ctx.fillStyle = INK;
      ctx.font = '700 ' + (compact() ? 11 : 13) + 'px "DM Sans", Arial, sans-serif';
      chart.data.datasets.forEach((ds, di) => {
        const meta = chart.getDatasetMeta(di);
        if (meta.hidden) return;
        meta.data.forEach((el, idx) => {
          const v = ds.data[idx];
          if (v == null) return;
          let txt = String(v);
          if (opts.mode === 'pct') txt = v.toFixed(opts.decimals ?? 1) + '%';
          if (opts.mode === 'signedPct') txt = (v > 0 ? '+' : '') + v.toFixed(1) + '%';
          if (opts.mode === 'units') txt = Math.round(v).toLocaleString('en-CA');
          ctx.textBaseline = horiz ? 'middle' : 'bottom';
          if (horiz) {
            ctx.textAlign = v < 0 ? 'right' : 'left';
            const x = v < 0 ? el.x - 6 : el.x + 6;
            ctx.fillText(txt, x, el.y);
          } else {
            ctx.textAlign = 'center';
            ctx.fillText(txt, el.x, el.y - 6);
          }
        });
      });
      ctx.restore();
    }
  };
  Chart.register(valueLabels);

  const charts = {};
  function buildChart(key, canvas) {
    if (charts[key]) return;
    const isMob = compact();
    if (key === 'rates2027') {
      charts[key] = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: D.rates2027.labels,
          datasets: [{ label: 'End-2027 BoC Policy Rate (%)', data: D.rates2027.values, backgroundColor: D.rates2027.colors, borderRadius: 5, barPercentage: 0.68 }]
        },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false,
          layout: { padding: { right: 56, top: 6, bottom: 6 } },
          plugins: { legend: { display: false }, valueLabels: { display: true, mode: 'pct', decimals: 2 } },
          scales: {
            x: { min: 2.0, max: 3.8, grid: { color: GRID }, ticks: { color: MUTED, callback: v => v.toFixed(2) + '%', font: { size: isMob ? 10 : 12 } }, title: { display: true, text: 'Bank of Canada Overnight Rate (%)', color: INK, font: { weight: '700', size: isMob ? 11 : 13 } } },
            y: { grid: { display: false }, ticks: { color: INK, font: { weight: '600', size: isMob ? 10 : 12 } } }
          }
        }
      });
    } else if (key === 'prices2027') {
      charts[key] = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: D.prices2027.labels,
          datasets: [{ label: '2027 Price Change Forecast (%)', data: D.prices2027.values, backgroundColor: D.prices2027.colors, borderRadius: 5, barPercentage: 0.68 }]
        },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false,
          layout: { padding: { right: 56, left: 50, top: 6, bottom: 6 } },
          plugins: { legend: { display: false }, valueLabels: { display: true, mode: 'signedPct' } },
          scales: {
            x: { min: -2.0, max: 4.5, grid: { color: GRID }, ticks: { color: MUTED, callback: v => (v > 0 ? '+' : '') + v + '%', font: { size: isMob ? 10 : 12 } }, title: { display: true, text: 'Forecast 2027 Home Price Change (%)', color: INK, font: { weight: '700', size: isMob ? 11 : 13 } } },
            y: { grid: { display: false }, ticks: { color: INK, font: { weight: '600', size: isMob ? 10 : 12 } } }
          }
        }
      });
    } else if (key === 'vacancy2026') {
      charts[key] = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: D.vacancy2026.labels,
          datasets: [{ label: 'Vacancy Rate (%)', data: D.vacancy2026.values, backgroundColor: D.vacancy2026.colors, borderRadius: 5, barPercentage: 0.68 }]
        },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false,
          layout: { padding: { right: 52, top: 6, bottom: 6 } },
          plugins: { legend: { display: false }, valueLabels: { display: true, mode: 'pct', decimals: 1 } },
          scales: {
            x: { min: 0, max: 8.0, grid: { color: GRID }, ticks: { color: MUTED, callback: v => v + '%', font: { size: isMob ? 10 : 12 } }, title: { display: true, text: 'CMHC Vacancy Rate, Fall 2026 Survey (%)', color: INK, font: { weight: '700', size: isMob ? 11 : 13 } } },
            y: { grid: { display: false }, ticks: { color: INK, font: { weight: '600', size: isMob ? 10 : 12 } } }
          }
        }
      });
    } else if (key === 'rents2026') {
      charts[key] = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: D.rents2026.labels,
          datasets: [{ label: 'YoY Asking Rent Change (%)', data: D.rents2026.values, backgroundColor: D.rents2026.colors, borderRadius: 5, barPercentage: 0.65 }]
        },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false,
          layout: { padding: { right: 54, left: 54, top: 6, bottom: 6 } },
          plugins: { legend: { display: false }, valueLabels: { display: true, mode: 'signedPct' } },
          scales: {
            x: { min: -7.0, max: 4.0, grid: { color: GRID }, ticks: { color: MUTED, callback: v => (v > 0 ? '+' : '') + v + '%', font: { size: isMob ? 10 : 12 } }, title: { display: true, text: 'Asking Rent Year-Over-Year Change, Nov 2026 (%)', color: INK, font: { weight: '700', size: isMob ? 11 : 13 } } },
            y: { grid: { display: false }, ticks: { color: INK, font: { weight: '600', size: isMob ? 10 : 12 } } }
          }
        }
      });
    } else if (key === 'capRates2026') {
      charts[key] = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: D.capRates2026.labels,
          datasets: [{ label: 'National Cap Rate (%)', data: D.capRates2026.values, backgroundColor: D.capRates2026.colors, borderRadius: 5, barPercentage: 0.66 }]
        },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false,
          layout: { padding: { right: 56, top: 6, bottom: 6 } },
          plugins: { legend: { display: false }, valueLabels: { display: true, mode: 'pct', decimals: 2 } },
          scales: {
            x: { min: 3.5, max: 7.5, grid: { color: GRID }, ticks: { color: MUTED, callback: v => v.toFixed(1) + '%', font: { size: isMob ? 10 : 12 } }, title: { display: true, text: 'CBRE Canada National Average Cap Rate, Q3 2026 (%)', color: INK, font: { weight: '700', size: isMob ? 11 : 13 } } },
            y: { grid: { display: false }, ticks: { color: INK, font: { weight: '600', size: isMob ? 10 : 12 } } }
          }
        }
      });
    } else if (key === 'starts2027') {
      charts[key] = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: D.starts2027.labels,
          datasets: [{ label: 'Annual Housing Starts (Units)', data: D.starts2027.values, backgroundColor: D.starts2027.colors, borderRadius: 6, barPercentage: 0.58 }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          layout: { padding: { top: 26, right: 12, left: 8, bottom: 6 } },
          plugins: { legend: { display: false }, valueLabels: { display: true, mode: 'units' } },
          scales: {
            y: { min: 180000, max: 275000, grid: { color: GRID }, ticks: { color: MUTED, callback: v => (v / 1000) + 'k', font: { size: isMob ? 10 : 12 } }, title: { display: true, text: 'Canada Housing Starts (Units)', color: INK, font: { weight: '700', size: isMob ? 11 : 13 } } },
            x: { grid: { display: false }, ticks: { color: INK, font: { weight: '600', size: isMob ? 10 : 12 } } }
          }
        }
      });
    } else if (key === 'cpi2027') {
      charts[key] = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: D.cpi2027.labels,
          datasets: [{ label: 'CPI Inflation (%)', data: D.cpi2027.values, backgroundColor: D.cpi2027.colors, borderRadius: 6, barPercentage: 0.58 }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          layout: { padding: { top: 26, right: 12, left: 8, bottom: 6 } },
          plugins: { legend: { display: false }, valueLabels: { display: true, mode: 'pct', decimals: 1 } },
          scales: {
            y: { min: 0, max: 3.8, grid: { color: GRID }, ticks: { color: MUTED, callback: v => v.toFixed(1) + '%', font: { size: isMob ? 10 : 12 } }, title: { display: true, text: 'Canada CPI Inflation YoY (%)', color: INK, font: { weight: '700', size: isMob ? 11 : 13 } } },
            x: { grid: { display: false }, ticks: { color: INK, font: { weight: '600', size: isMob ? 10 : 12 } } }
          }
        }
      });
    }
  }

  const slides = Array.from(document.querySelectorAll('.slide[data-slide]'));
  const counter = document.getElementById('counter');
  const notesDrawer = document.getElementById('notesDrawer');
  let cur = 0;

  function show(i) {
    cur = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, idx) => s.classList.toggle('on', idx === cur));
    if (counter) counter.textContent = (cur + 1) + ' / ' + slides.length;
    if (location.hash !== '#' + (cur + 1)) history.replaceState(null, '', '#' + (cur + 1));
    const active = slides[cur];
    active.querySelectorAll('[data-chart]').forEach(el => {
      const c = el.querySelector('canvas');
      if (c) buildChart(el.getAttribute('data-chart'), c);
    });
    const noteEl = active.querySelector('aside.notes');
    if (notesDrawer) notesDrawer.innerHTML = noteEl ? noteEl.innerHTML : '<p>No speaker notes for this slide.</p>';
  }

  document.getElementById('prevBtn')?.addEventListener('click', () => show(cur - 1));
  document.getElementById('nextBtn')?.addEventListener('click', () => show(cur + 1));
  document.getElementById('notesBtn')?.addEventListener('click', () => document.body.classList.toggle('show-notes'));
  document.getElementById('camBtn')?.addEventListener('click', () => document.body.classList.toggle('show-cam'));

  window.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); show(cur + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(cur - 1); }
    else if (e.key === 'n' || e.key === 'N') document.body.classList.toggle('show-notes');
    else if (e.key === 'c' || e.key === 'C') document.body.classList.toggle('show-cam');
  });

  const hashNum = parseInt(location.hash.replace('#', ''), 10);
  show(Number.isFinite(hashNum) && hashNum >= 1 && hashNum <= slides.length ? hashNum - 1 : 0);
})();
