(() => {
  const D = window.DECK_DATA || {};
  const compact = () => window.innerWidth < 760;
  const INK = '#162d34';
  const MUTED = '#4a636d';
  const GRID = 'rgba(22,45,52,0.12)';
  const RED = '#ed3c4d';
  const TEAL = '#227e90';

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
          if (opts.mode === 'cad') txt = (v < 0 ? '-$' : '+$') + Math.abs(Math.round(v)).toLocaleString('en-CA');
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
    if (key === 'equifaxMarkets') {
      charts[key] = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: D.equifaxMarkets.labels,
          datasets: [{
            label: 'Share of mortgages underwater (%)',
            data: D.equifaxMarkets.values,
            backgroundColor: D.equifaxMarkets.colors,
            borderRadius: 5,
            barPercentage: 0.72,
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: 54, left: 4, top: 6, bottom: 4 } },
          plugins: {
            legend: { display: false },
            valueLabels: { display: true, mode: 'pct', decimals: 2 },
            tooltip: { callbacks: { label: c => c.parsed.x.toFixed(2) + '% underwater' } }
          },
          scales: {
            x: {
              beginAtZero: true, max: 9.5,
              grid: { color: GRID },
              ticks: { color: MUTED, callback: v => v + '%', font: { size: isMob ? 11 : 13 } },
              title: { display: true, text: 'Share of mortgages in negative equity (%)', color: INK, font: { weight: '700', size: isMob ? 11 : 13 } }
            },
            y: {
              grid: { display: false },
              ticks: { color: INK, font: { weight: '600', size: isMob ? 11 : 13 } }
            }
          }
        }
      });
    } else if (key === 'whoUnderwater') {
      charts[key] = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: D.whoUnderwater.labels,
          datasets: [{
            label: 'Share (%)',
            data: D.whoUnderwater.values,
            backgroundColor: D.whoUnderwater.colors,
            borderRadius: 5,
            barPercentage: 0.72,
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: 52, left: 4, top: 6, bottom: 4 } },
          plugins: {
            legend: { display: false },
            valueLabels: { display: true, mode: 'pct', decimals: 1 },
            tooltip: { callbacks: { label: c => c.parsed.x.toFixed(1) + '%' } }
          },
          scales: {
            x: {
              beginAtZero: true, max: 29,
              grid: { color: GRID },
              ticks: { color: MUTED, callback: v => v + '%', font: { size: isMob ? 11 : 13 } },
              title: { display: true, text: 'Share of mortgages (%)', color: INK, font: { weight: '700', size: isMob ? 11 : 13 } }
            },
            y: {
              grid: { display: false },
              ticks: { color: INK, font: { weight: '600', size: isMob ? 11 : 13 } }
            }
          }
        }
      });
    } else if (key === 'hpiHistory') {
      charts[key] = new Chart(canvas, {
        type: 'line',
        data: {
          labels: D.hpiHistory.dates,
          datasets: D.hpiHistory.series.map(s => ({
            label: s.label,
            data: s.data,
            borderColor: s.color,
            backgroundColor: s.color,
            borderWidth: s.label.includes('Greater Toronto') || s.label.includes('Canada') ? 3 : 2.2,
            borderDash: s.dash,
            pointRadius: 0,
            pointHoverRadius: 4,
            tension: 0.2,
          }))
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          layout: { padding: { right: 12, left: 6, top: 6, bottom: 4 } },
          plugins: {
            legend: { position: 'bottom', labels: { color: INK, boxWidth: 16, font: { size: isMob ? 11 : 12, weight: '600' } } },
            valueLabels: { display: false },
            tooltip: { callbacks: { label: c => c.dataset.label.split(' (')[0] + ': $' + Math.round(c.parsed.y).toLocaleString('en-CA') } }
          },
          scales: {
            x: {
              grid: { display: false },
              ticks: { color: MUTED, maxTicksLimit: isMob ? 6 : 12, font: { size: isMob ? 10 : 12 } },
              title: { display: true, text: 'Month (Jan 2015 to Oct 2026)', color: INK, font: { weight: '700', size: isMob ? 11 : 12 } }
            },
            y: {
              grid: { color: GRID },
              ticks: { color: MUTED, callback: v => '$' + (v / 1000).toFixed(0) + 'k', font: { size: isMob ? 10 : 12 } },
              title: { display: true, text: 'CREA MLS HPI Composite Benchmark (CAD)', color: INK, font: { weight: '700', size: isMob ? 11 : 12 } }
            }
          }
        }
      });
    } else if (key === 'provinces') {
      charts[key] = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: D.provinces.labels,
          datasets: [{
            label: 'Change vs 2022 peak (%)',
            data: D.provinces.values,
            backgroundColor: D.provinces.values.map(v => v < 0 ? RED : TEAL),
            borderRadius: 4,
            barPercentage: 0.74,
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: 56, left: 54, top: 4, bottom: 4 } },
          plugins: {
            legend: { display: false },
            valueLabels: { display: true, mode: 'signedPct' },
            tooltip: { callbacks: { label: c => (c.parsed.x > 0 ? '+' : '') + c.parsed.x.toFixed(1) + '% vs 2022 peak' } }
          },
          scales: {
            x: {
              min: -35, max: 36,
              grid: { color: GRID },
              ticks: { color: MUTED, callback: v => (v > 0 ? '+' : '') + v + '%', font: { size: isMob ? 10 : 12 } },
              title: { display: true, text: 'Oct 2026 vs 2022 Peak Benchmark Price (%)', color: INK, font: { weight: '700', size: isMob ? 11 : 13 } }
            },
            y: {
              grid: { display: false },
              ticks: { color: INK, font: { weight: '600', size: isMob ? 11 : 13 } }
            }
          }
        }
      });
    } else if (key === 'metros') {
      charts[key] = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: D.metros.labels,
          datasets: [{
            label: 'Change vs 2022 peak (%)',
            data: D.metros.values,
            backgroundColor: D.metros.values.map(v => v < 0 ? RED : TEAL),
            borderRadius: 3,
            barPercentage: 0.78,
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: 52, left: 52, top: 2, bottom: 2 } },
          plugins: {
            legend: { display: false },
            valueLabels: { display: true, mode: 'signedPct' },
            tooltip: { callbacks: { label: c => (c.parsed.x > 0 ? '+' : '') + c.parsed.x.toFixed(1) + '% vs 2022 peak' } }
          },
          scales: {
            x: {
              min: -42, max: 42,
              grid: { color: GRID },
              ticks: { color: MUTED, callback: v => (v > 0 ? '+' : '') + v + '%', font: { size: isMob ? 10 : 12 } },
              title: { display: true, text: 'CREA MLS HPI Oct 2026 vs 2022 Peak (%)', color: INK, font: { weight: '700', size: isMob ? 11 : 12 } }
            },
            y: {
              grid: { display: false },
              ticks: { color: INK, font: { weight: '600', size: isMob ? 10 : 12 } }
            }
          }
        }
      });
    } else if (key === 'workedExample') {
      charts[key] = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: D.workedExample.labels,
          datasets: [{
            label: '5-Year Dollar Impact (CAD)',
            data: D.workedExample.values,
            backgroundColor: D.workedExample.colors,
            borderRadius: 5,
            barPercentage: 0.65,
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { right: 86, left: 86, top: 6, bottom: 6 } },
          plugins: {
            legend: { display: false },
            valueLabels: { display: true, mode: 'cad' },
            tooltip: { callbacks: { label: c => (c.parsed.x < 0 ? '-$' : '+$') + Math.abs(Math.round(c.parsed.x)).toLocaleString('en-CA') } }
          },
          scales: {
            x: {
              min: -165000, max: 135000,
              grid: { color: GRID },
              ticks: { color: MUTED, callback: v => (v < 0 ? '-$' : '$') + Math.abs(v / 1000) + 'k', font: { size: isMob ? 10 : 12 } },
              title: { display: true, text: '5-Year Dollar Flow (CAD, before tax deductions)', color: INK, font: { weight: '700', size: isMob ? 11 : 13 } }
            },
            y: {
              grid: { display: false },
              ticks: { color: INK, font: { weight: '600', size: isMob ? 11 : 13 } }
            }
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
