(() => {
  const D = window.DECK_DATA || {};
  const compact = () => innerWidth < 760;
  const C = {
    text: '#fdf7ee', muted: '#b4c7d4', grid: 'rgba(159,182,198,.16)',
    teal: '#3fb8cc', red: '#ff5a69', amber: '#f2b84b', pale: 'rgba(159,182,198,.42)'
  };
  const fmt = (v, d = 0) => Number(v).toLocaleString('en-CA', {minimumFractionDigits:d, maximumFractionDigits:d});
  const wrap = (s, n = compact() ? 15 : 24) => {
    if (typeof s !== 'string' || s.length <= n) return s;
    const out = []; let line = '';
    s.split(' ').forEach(word => {
      const next = (line + ' ' + word).trim();
      if (line && next.length > n) { out.push(line); line = word; } else line = next;
    });
    if (line) out.push(line);
    return out;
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
          const displayValue = dataset.displayValues?.[index];
          let label = displayValue ?? String(value);
          if (displayValue == null && options.mode === 'pct') label = `${value > 0 ? '+' : ''}${fmt(value, options.decimals ?? 1)}%`;
          if (displayValue == null && options.mode === 'months') label = fmt(value, value % 1 ? 1 : 0);
          if (displayValue == null && options.mode === 'count') label = fmt(value);
          ctx.textAlign = horizontal ? (value < 0 ? 'right' : 'left') : 'center';
          ctx.textBaseline = horizontal ? 'middle' : 'bottom';
          const x = horizontal ? (value < 0 ? (compact() ? element.base - 6 : element.x - 6) : element.x + 6) : element.x;
          const y = horizontal ? element.y : element.y - 7;
          ctx.fillText(label, x, y);
        });
      });
      ctx.restore();
    }
  };
  const guide = {
    id: 'guide',
    beforeDatasetsDraw(chart) {
      const options = chart.options.plugins.guide;
      if (!options) return;
      const ctx = chart.ctx;
      const area = chart.chartArea;
      ctx.save();
      (options.lines || []).forEach(item => {
        const scale = chart.scales[item.axis || 'x'];
        if (!scale) return;
        const pixel = scale.getPixelForValue(item.value);
        ctx.strokeStyle = item.color || C.amber;
        ctx.lineWidth = item.width || 2;
        ctx.setLineDash(item.dash || [6,5]);
        ctx.beginPath();
        if ((item.axis || 'x') === 'x') {
          ctx.moveTo(pixel, area.top);
          ctx.lineTo(pixel, area.bottom);
        } else {
          ctx.moveTo(area.left, pixel);
          ctx.lineTo(area.right, pixel);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = item.color || C.amber;
        ctx.font = `700 ${compact() ? 10 : 13}px "DM Sans"`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        const labelX = compact() ? area.left : Math.min(pixel + 5, area.right - 150);
        ctx.fillText(item.label, labelX, area.top + (item.offset || 4));
      });
      ctx.restore();
    }
  };
  Chart.register(valueLabels, guide);
  Chart.defaults.font.family = '"DM Sans", Arial, sans-serif';
  Chart.defaults.color = C.muted;
  const common = (extra = {}) => ({
    responsive: true,
    maintainAspectRatio: false,
    animation: matchMedia('(prefers-reduced-motion: reduce)').matches ? false : {duration:650},
    layout: {padding:{top:32,right:compact()?48:72,bottom:8,left:4}},
    plugins: {
      legend:{display:false,labels:{color:C.text,font:{size:compact()?11:14}}},
      tooltip:{enabled:true},
      valueLabels:{display:true},
      guide:null
    },
    ...extra
  });
  const horizontalBars = (labels, values, colors, options = {}) => ({
    type:'bar',
    data:{labels:labels.map(label => wrap(label, options.wrap || 18)),datasets:[{data:values,displayValues:options.displayValues,backgroundColor:colors,borderWidth:0,borderRadius:3,maxBarThickness:compact()?28:48}]},
    options:common({
      indexAxis:'y',
      layout:{padding:{top:34,right:compact()?50:82,bottom:6,left:4}},
      plugins:{legend:{display:false},tooltip:{enabled:true},valueLabels:{display:true,mode:options.mode || 'pct',decimals:options.decimals},guide:options.guide || null},
      scales:{
        x:{beginAtZero:options.beginAtZero !== false,min:options.min,max:options.max,grid:{color:C.grid},ticks:{color:C.muted,callback:options.tick},title:{display:true,text:options.title || '',color:C.muted,font:{size:compact()?12:15,weight:'600'}}},
        y:{grid:{display:false},ticks:{autoSkip:false,color:C.text,font:{size:compact()?10:14,weight:'600'}}}
      }
    })
  });
  const charts = {
    nationalSales: () => ({
      type:'bar',
      data:{labels:['November sales','10 year average'],datasets:[{data:[D.national.salesSA,D.national.tenYearAvg],backgroundColor:[C.red,C.teal],borderWidth:0,borderRadius:4,maxBarThickness:compact()?70:120}]},
      options:common({
        layout:{padding:{top:35,right:20,bottom:8,left:4}},
        plugins:{legend:{display:false},tooltip:{enabled:true},valueLabels:{display:true,mode:'count'},guide:null},
        scales:{x:{grid:{display:false},ticks:{autoSkip:false,color:C.text,font:{size:compact()?12:15,weight:'700'}}},y:{beginAtZero:true,max:50000,grid:{color:C.grid},ticks:{color:C.muted,callback:value=>fmt(value)},title:{display:true,text:'Seasonally adjusted sales, count',color:C.muted,font:{size:compact()?12:15,weight:'600'}}}}
      })
    }),
    inventoryNational: () => horizontalBars(['November 2026'],[D.national.monthsInventory],[C.teal],{
      min:0,max:8,mode:'months',displayValues:['5.3'],title:'Months of inventory',tick:value=>fmt(value,1),
      guide:{lines:[
        {axis:'x',value:D.national.sellerBelow,label:'Seller below 3.6',color:C.teal,offset:4},
        {axis:'x',value:D.national.buyerAbove,label:'Buyer above 6.4',color:C.red,offset:22}
      ]}
    }),
    provinces: () => {
      const values = [...D.provincialAvgPriceYoYPct].sort((a,b)=>b.pct-a.pct);
      return horizontalBars(values.map(item=>item.prov),values.map(item=>item.pct),values.map(item=>item.prov==='Canada'?C.amber:(item.pct>=0?C.teal:C.red)),{
        beginAtZero:false,min:-7,max:7,mode:'pct',decimals:1,title:'Average price change, November 2026 vs November 2025',tick:value=>`${value}%`,wrap:23,
        guide:{lines:[{axis:'x',value:0,label:'No change',color:C.muted,offset:4}]}
      });
    },
    monthsInventory: () => horizontalBars(D.monthsInventory.map(item=>item.market),D.monthsInventory.map(item=>item.value),D.monthsInventory.map(item=>item.value>6.4?C.red:(item.value<3.6?C.teal:C.pale)),{
      min:0,max:8.5,mode:'months',displayValues:D.monthsInventory.map(item=>item.display),title:'Months of inventory or supply',tick:value=>fmt(value,1),wrap:20,
      guide:{lines:[
        {axis:'x',value:3.6,label:'Seller 3.6',color:C.teal,offset:4},
        {axis:'x',value:5.3,label:'Canada 5.3',color:C.amber,offset:22},
        {axis:'x',value:6.4,label:'Buyer 6.4',color:C.red,offset:40}
      ]}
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
    if (['ArrowRight','PageDown'].includes(event.key) || (event.key === ' ' && !event.shiftKey)) { event.preventDefault(); go(current + 1); }
    else if (['ArrowLeft','PageUp'].includes(event.key) || (event.key === ' ' && event.shiftKey)) { event.preventDefault(); go(current - 1); }
    else if (event.key === 'Home') go(0);
    else if (event.key === 'End') go(slides.length - 1);
    else if (event.key.toLowerCase() === 'n') document.body.classList.toggle('shownotes');
    else if (event.key.toLowerCase() === 'c') document.body.classList.toggle('show-cam');
  });
  let startX = 0, startY = 0;
  document.addEventListener('touchstart', event => { startX = event.touches[0].clientX; startY = event.touches[0].clientY; }, {passive:true});
  document.addEventListener('touchend', event => {
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.5) go(current + (dx < 0 ? 1 : -1));
  }, {passive:true});
  addEventListener('hashchange', () => go(fromHash()));
  let resizeTimer;
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => draw(slides[current]), 150); });
  go(fromHash());
})();
