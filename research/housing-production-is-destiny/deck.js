(() => {
  const compact = () => innerWidth < 760;
  const C = {
    text: '#fdf7ee', muted: '#b4c7d4', grid: 'rgba(159,182,198,.16)',
    teal: '#3fb8cc', red: '#ff5a69', amber: '#f2b84b', pale: 'rgba(159,182,198,.42)'
  };
  const fmt = (value, digits = 0) => Number(value).toLocaleString('en-CA', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  });
  const wrap = (text, limit = compact() ? 15 : 24) => {
    if (typeof text !== 'string' || text.length <= limit) return text;
    const lines = [];
    let line = '';
    text.split(' ').forEach(word => {
      const next = `${line} ${word}`.trim();
      if (line && next.length > limit) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    });
    if (line) lines.push(line);
    return lines;
  };
  const valueLabels = {
    id: 'valueLabels',
    afterDatasetsDraw(chart) {
      const options = chart.options.plugins.valueLabels;
      if (!options || !options.display) return;
      const horizontal = chart.options.indexAxis === 'y';
      const ctx = chart.ctx;
      ctx.save();
      ctx.fillStyle = C.text;
      ctx.font = `700 ${compact() ? 11 : 14}px "DM Sans"`;
      chart.data.datasets.forEach((dataset, datasetIndex) => {
        const meta = chart.getDatasetMeta(datasetIndex);
        if (meta.hidden) return;
        meta.data.forEach((element, index) => {
          const value = dataset.data[index];
          if (value == null) return;
          let label = dataset.displayValues?.[index] ?? fmt(value);
          if (!dataset.displayValues && options.mode === 'pct') label = `${value > 0 ? '+' : ''}${fmt(value)}%`;
          if (!dataset.displayValues && options.mode === 'months') label = fmt(value, value % 1 ? 1 : 0);
          if (!dataset.displayValues && options.mode === 'ratio') label = fmt(value, 2);
          if (!dataset.displayValues && options.mode === 'money') label = `$${fmt(value)}`;
          const fitNegativeLabelInside = horizontal && value < 0 && compact() && options.mobileNegativeInside;
          ctx.textAlign = horizontal ? (value < 0 ? 'right' : 'left') : 'center';
          ctx.textBaseline = horizontal ? 'middle' : 'bottom';
          let x = horizontal ? (value < 0 ? element.x - 7 : element.x + 7) : element.x;
          if (fitNegativeLabelInside) {
            const labelWidth = ctx.measureText(label).width;
            const barWidth = Math.abs(element.base - element.x);
            ctx.textAlign = 'left';
            x = barWidth >= labelWidth + 14 ? element.x + 7 : element.base + 7;
            x = Math.min(x, chart.chartArea.right - labelWidth);
          }
          const y = horizontal ? element.y : element.y - 8;
          ctx.fillText(label, x, y);
        });
      });
      ctx.restore();
    }
  };
  Chart.register(valueLabels);
  Chart.defaults.font.family = '"DM Sans", Arial, sans-serif';
  Chart.defaults.color = C.muted;

  const common = extra => ({
    responsive: true,
    maintainAspectRatio: false,
    animation: matchMedia('(prefers-reduced-motion: reduce)').matches ? false : {duration: 650},
    layout: {padding: {top: 34, right: compact() ? 50 : 86, bottom: 8, left: 4}},
    plugins: {
      legend: {display: false},
      tooltip: {enabled: true},
      valueLabels: {display: true}
    },
    ...extra
  });

  const horizontalBars = (labels, values, colors, options = {}) => ({
    type: 'bar',
    data: {
      labels: labels.map(label => wrap(label, options.wrap || 18)),
      datasets: [{
        data: values,
        displayValues: options.displayValues,
        backgroundColor: colors,
        borderWidth: 0,
        borderRadius: 3,
        maxBarThickness: compact() ? 28 : 48
      }]
    },
    options: common({
      indexAxis: 'y',
      layout: {padding: {top: 34, right: compact() ? 54 : 92, bottom: 8, left: 4}},
      plugins: {
        legend: {display: false},
        tooltip: {enabled: true},
        valueLabels: {
          display: true,
          mode: options.mode || 'count',
          mobileNegativeInside: options.mobileNegativeInside
        }
      },
      scales: {
        x: {
          beginAtZero: options.beginAtZero !== false,
          min: options.min,
          max: options.max,
          grid: {color: C.grid},
          ticks: {color: C.muted, callback: options.tick},
          title: {display: true, text: options.title, color: C.muted, font: {size: compact() ? 12 : 15, weight: '600'}}
        },
        y: {grid: {display: false}, ticks: {autoSkip: false, color: C.text, font: {size: compact() ? 10 : 14, weight: '600'}}}
      }
    })
  });

  const charts = {
    youngKids: () => horizontalBars(
      ['Austin', 'Raleigh', 'SF Bay Area', 'Los Angeles', 'New York metro'],
      [98, 87, -38, -36, -34],
      [C.teal, C.teal, C.red, C.red, C.red],
      {
        beginAtZero: false,
        min: -50,
        max: 110,
        mode: 'pct',
        mobileNegativeInside: true,
        title: 'Change in population under age 5, 2005 to 2024 (%).',
        tick: value => `${value}%`
      }
    ),
    approvals: () => horizontalBars(
      ['Toronto', 'Markham', 'Ottawa', 'Vancouver', 'Calgary', 'Edmonton', 'Saskatoon'],
      [25, 22.6, 16.9, 7.7, 4.2, 3.4, 2],
      [C.red, C.red, C.amber, C.teal, C.teal, C.teal, C.teal],
      {
        min: 0,
        max: 28,
        mode: 'months',
        title: 'Months from complete application to planning approval.',
        tick: value => fmt(value)
      }
    ),
    charges: () => horizontalBars(
      ['Toronto', 'Markham', 'Vancouver', 'Calgary', 'Edmonton'],
      [195300, 186900, 104300, 93000, 36000],
      [C.red, C.red, C.amber, C.amber, C.teal],
      {
        min: 0,
        max: 220000,
        mode: 'money',
        title: 'Municipal charges per low-rise unit, 2024 (CAD).',
        tick: value => `$${fmt(value / 1000)}k`
      }
    ),
    startsNeed: () => horizontalBars(
      ['Nov 2026 six-month trend', 'CMHC need, lower bound', 'CMHC need, upper bound'],
      [246550, 417000, 469000],
      [C.red, C.teal, C.teal],
      {
        min: 0,
        max: 520000,
        displayValues: ['246,550', '417,000', '469,000'],
        title: 'Annualized housing starts (units).',
        tick: value => `${fmt(value / 1000)}k`,
        wrap: 22
      }
    ),
    authorized: () => ({
      type: 'bar',
      data: {
        labels: [['Prior rolling', '12 months'], ['Nov 2025 to', 'Oct 2026']],
        datasets: [{
          data: [309900, 297400],
          displayValues: ['309,900', '297,400'],
          backgroundColor: [C.teal, C.red],
          borderWidth: 0,
          borderRadius: 4,
          maxBarThickness: compact() ? 72 : 120
        }]
      },
      options: common({
        layout: {padding: {top: 38, right: 24, bottom: 8, left: 4}},
        plugins: {legend: {display: false}, tooltip: {enabled: true}, valueLabels: {display: true}},
        scales: {
          x: {grid: {display: false}, ticks: {autoSkip: false, color: C.text, font: {size: compact() ? 12 : 15, weight: '700'}}},
          y: {
            beginAtZero: true,
            max: 350000,
            grid: {color: C.grid},
            ticks: {color: C.muted, callback: value => `${fmt(value / 1000)}k`},
            title: {display: true, text: 'Units authorized in rolling 12 months.', color: C.muted, font: {size: compact() ? 12 : 15, weight: '600'}}
          }
        }
      })
    }),
    peoplePerStart: () => horizontalBars(
      ['North Bay', 'Brampton', 'Toronto', 'Mississauga'],
      [20.28, 8.20, 3.07, 0.34],
      [C.red, C.amber, C.teal, C.teal],
      {
        min: 0,
        max: 23,
        mode: 'ratio',
        title: 'People added per home started, 2020 to 2025.',
        tick: value => fmt(value)
      }
    )
  };

  let instances = [];
  function draw(slide) {
    instances.forEach(chart => chart.destroy());
    instances = [];
    slide.querySelectorAll('[data-chart]').forEach(host => {
      const factory = charts[host.dataset.chart];
      if (!factory) return;
      instances.push(new Chart(host.querySelector('canvas'), factory()));
    });
  }

  const slides = [...document.querySelectorAll('.slide')];
  const position = document.getElementById('pos');
  const progress = document.getElementById('pbar');
  let current = 0;
  const fromHash = () => {
    const match = location.hash.match(/^#(\d+)$/);
    return match ? Math.max(0, Math.min(slides.length - 1, Number(match[1]) - 1)) : 0;
  };
  function go(next) {
    next = Math.max(0, Math.min(slides.length - 1, next));
    slides[current]?.classList.remove('on');
    current = next;
    slides[current].classList.add('on');
    slides[current].scrollTop = 0;
    position.textContent = `${current + 1} / ${slides.length}`;
    progress.style.width = `${((current + 1) / slides.length) * 100}%`;
    document.getElementById('prev').disabled = current === 0;
    document.getElementById('next').disabled = current === slides.length - 1;
    history.replaceState(null, '', `#${current + 1}`);
    draw(slides[current]);
  }
  document.getElementById('prev').onclick = () => go(current - 1);
  document.getElementById('next').onclick = () => go(current + 1);
  document.getElementById('nbtn').onclick = () => document.body.classList.toggle('shownotes');
  document.addEventListener('keydown', event => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (['ArrowRight', 'PageDown'].includes(event.key) || (event.key === ' ' && !event.shiftKey)) {
      event.preventDefault();
      go(current + 1);
    } else if (['ArrowLeft', 'PageUp'].includes(event.key) || (event.key === ' ' && event.shiftKey)) {
      event.preventDefault();
      go(current - 1);
    } else if (event.key === 'Home') go(0);
    else if (event.key === 'End') go(slides.length - 1);
    else if (event.key.toLowerCase() === 'n') document.body.classList.toggle('shownotes');
    else if (event.key.toLowerCase() === 'c') document.body.classList.toggle('show-cam');
  });
  let startX = 0;
  let startY = 0;
  document.addEventListener('touchstart', event => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  }, {passive: true});
  document.addEventListener('touchend', event => {
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.5) go(current + (dx < 0 ? 1 : -1));
  }, {passive: true});
  addEventListener('hashchange', () => go(fromHash()));
  let resizeTimer;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => draw(slides[current]), 150);
  });
  go(fromHash());
})();
