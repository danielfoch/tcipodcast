(() => {
  const compact = () => innerWidth < 760;
  const C = {
    ink: '#162d34', muted: '#587078', grid: '#dbe4e7',
    teal: '#227e90', red: '#ed3c4d'
  };
  const fmt = (value, digits = 0) => Number(value).toLocaleString('en-CA', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  });

  const valueLabels = {
    id: 'valueLabels',
    afterDatasetsDraw(chart) {
      const options = chart.options.plugins.valueLabels;
      if (!options || !options.display) return;
      const horizontal = chart.options.indexAxis === 'y';
      const ctx = chart.ctx;
      ctx.save();
      ctx.font = `700 ${options.fontSize ?? (compact() ? 13 : 18)}px "DM Sans"`;
      chart.data.datasets.forEach((dataset, datasetIndex) => {
        const meta = chart.getDatasetMeta(datasetIndex);
        meta.data.forEach((element, index) => {
          const value = dataset.data[index];
          const label = dataset.displayValues?.[index] ?? fmt(value);
          if (horizontal) {
            const external = options.external;
            ctx.fillStyle = external ? C.ink : '#ffffff';
            ctx.textBaseline = 'middle';
            ctx.textAlign = external ? 'left' : (value >= 0 ? 'right' : 'left');
            const x = external ? (value >= 0 ? element.x + 7 : element.base + 7) : element.x + (value >= 0 ? -8 : 8);
            ctx.fillText(label, x, element.y);
          } else {
            ctx.fillStyle = C.ink;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';
            ctx.fillText(label, element.x, element.y - 8);
          }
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
    plugins: {
      legend: {display: false},
      tooltip: {enabled: true},
      valueLabels: {display: true}
    },
    ...extra
  });

  const charts = {
    homeCapital: () => ({
      type: 'bar',
      data: {
        labels: [['Late March', '2017'], ['May 1', '2017']],
        datasets: [{
          data: [2000, 324.1],
          displayValues: ['about $2B', '$324.1M'],
          backgroundColor: [C.teal, C.red],
          borderWidth: 0,
          borderRadius: 4,
          maxBarThickness: compact() ? 74 : 150
        }]
      },
      options: common({
        layout: {padding: {top: 42, right: 18, bottom: 6, left: 4}},
        scales: {
          x: {grid: {display: false}, ticks: {color: C.ink, font: {size: compact() ? 15 : 18, weight: '700'}}},
          y: {
            beginAtZero: true,
            max: 2200,
            grid: {color: C.grid},
            ticks: {color: C.muted, font: {size: compact() ? 13 : 16}, callback: value => `$${fmt(value)}M`},
            title: {display: true, text: '$ millions', color: C.muted, font: {size: compact() ? 14 : 18, weight: '600'}}
          }
        }
      })
    }),
    landHouse: () => ({
      type: 'bar',
      data: {
        labels: compact()
          ? ['Prime Land', ['House:', 'Land'], ['House:', 'Total'], ['House:', 'Construction']]
          : ['Prime Land', 'House: Land', 'House: Total', 'House: Construction'],
        datasets: [{
          data: [185, 60, -20, -85],
          displayValues: ['just under +200%', 'about +60%', 'about -20%', 'about -80% to -90%'],
          backgroundColor: [C.red, C.teal, C.teal, C.teal],
          borderWidth: 0,
          borderRadius: 3,
          maxBarThickness: compact() ? 42 : 54
        }]
      },
      options: common({
        indexAxis: 'y',
        layout: {padding: {top: 12, right: compact() ? 116 : 166, bottom: 4, left: 4}},
        plugins: {
          legend: {display: false},
          tooltip: {enabled: true, callbacks: {label: context => context.dataset.displayValues?.[context.dataIndex] ?? fmt(context.raw)}},
          valueLabels: {display: true, external: true, fontSize: compact() ? 11 : 18}
        },
        scales: {
          x: {
            min: -100,
            max: 200,
            grid: {color: C.grid},
            ticks: {color: C.muted, font: {size: compact() ? 13 : 16}, callback: value => `${value > 0 ? '+' : ''}${value}%`},
            title: {display: true, text: 'Change from 2027 to 2045, approximate', color: C.muted, font: {size: compact() ? 14 : 18, weight: '600'}}
          },
          y: {grid: {display: false}, ticks: {autoSkip: false, color: C.ink, font: {size: compact() ? 13 : 18, weight: '700'}}}
        }
      })
    })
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
    if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(event.key) || (event.key === ' ' && !event.shiftKey)) {
      event.preventDefault();
      go(current + 1);
    } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(event.key) || (event.key === ' ' && event.shiftKey)) {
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
