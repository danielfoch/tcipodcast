/* The December 17 segment. The public price API is optional during playback. */
(function () {
  const {prices: P, january: J} = window.DECK_DATA;
  const styles = getComputedStyle(document.documentElement);
  const colour = name => styles.getPropertyValue('--' + name).trim();
  const pct = v => v.toFixed(1) + '%';
  const size = () => Math.min(21, Math.max(12, Math.round(innerWidth / 86)));
  const compact = () => innerWidth <= 900;
  const series = (label, data, ink, options = {}) => ({
    label, data, borderColor: colour(ink), backgroundColor: colour(ink),
    borderWidth: compact() ? 2.4 : 4, tension: 0, spanGaps: false,
    pointRadius: compact() ? 3 : 4.5, pointHoverRadius: 7, pointHitRadius: 10,
    pointBorderWidth: 1.5, pointBorderColor: colour('bg'), ...options
  });

  function lines(labels, datasets, min, max, step, odds = false) {
    const font = {family: '"DM Sans", sans-serif', size: size(), weight: '500'};
    const ticks = {color:'#c3d6e4', font, padding:compact() ? 4 : 10};
    return {
      type:'line', data:{labels, datasets}, plugins:[Deck.lineReveal],
      options:{
        responsive:true, maintainAspectRatio:false, animation:false,
        layout:{padding:{right:compact() ? 4 : 12, top:8}},
        interaction:{intersect:false, mode:'index', axis:'x'},
        plugins:{legend:{display:false}, tooltip:{
          padding:14, titleFont:font, bodyFont:font, usePointStyle:true,
          callbacks:{label:c => c.dataset.label + '  ' + pct(c.raw)}
        }},
        scales:{
          x:{border:{display:false}, grid:{display:false},
             ticks:{...ticks,maxRotation:0,autoSkip:true,maxTicksLimit:compact()?5:(odds?8:12)}},
          y:{min,max,border:{display:false},grid:{color:'rgba(181,207,222,.20)',drawTicks:false},
             ticks:{...ticks,stepSize:step,callback:n=>n+'%'}}
        }
      }
    };
  }

  Deck.chart('ca-inflation', () => lines(P.months, [
    series('Headline CPI', P.canada.headline, 'aqua'),
    series('All food', P.canada.food, 'coral', {pointRadius:compact()?4:7, pointStyle:'rectRot'}),
    series('CPI-trim', P.canada.trim, 'gold', {pointStyle:'triangle',pointRadius:compact()?4:6}),
    series('CPI-median', P.canada.median, 'violet', {borderDash:[9,6],pointRadius:compact()?3.5:5,
      pointBackgroundColor:colour('bg'),pointBorderColor:colour('violet'),pointBorderWidth:2.5})
  ], 1, 8, 1));
  Deck.chart('us-inflation', () => lines(P.months, [
    series('Headline PPI', P.us.ppi, 'coral'),
    series('Headline CPI', P.us.headline, 'aqua', {pointRadius:c=>c.dataIndex===11?7:(compact()?3:4.5)}),
    series('Core PCE', P.us.corePce, 'gold', {pointStyle:'triangle',pointRadius:compact()?4:6})
  ], 2, 7, 1));

  const zone = 'America/Toronto';
  const dateText = t => new Date(t*1000).toLocaleDateString('en-US',
    {month:'short',day:'numeric',timeZone:zone});
  const timeText = t => new Date(t*1000).toLocaleTimeString('en-US',
    {hour:'numeric',minute:'2-digit',timeZone:zone});
  const basis = (row, idx) => Math.round((row[idx]+row[idx+1])*10000)/100;
  const oddsSlide = document.getElementById('january-odds');
  function setReadings() {
    const last = J.rows.at(-1);
    const fed = basis(last,3), boc = basis(last,1);
    oddsSlide.querySelector('.fed dd').textContent = Math.round(fed)+'%';
    oddsSlide.querySelector('.boc dd').textContent = Math.round(boc)+'%';
    oddsSlide.querySelector('h2').textContent = fed > boc ?
      'Markets see a January hike as more likely at the Fed' :
      'How likely is a January rate hike in Canada and the U.S.?';
    document.getElementById('quote-time').textContent =
      'As of '+dateText(last[0])+' at '+timeText(last[0])+' ET.';
  }
  function oddsData() {
    return [series('Federal Reserve',J.rows.map(row=>basis(row,3)),'coral'),
            series('Bank of Canada',J.rows.map(row=>basis(row,1)),'aqua')].map(d=>({
      ...d,pointRadius:c=>c.dataIndex===J.rows.length-1 ? 6 : (compact()?0:2.7)
    }));
  }
  const dates = () => J.rows.map(row=>dateText(row[0]));
  Deck.chart('hike-odds', () => lines(dates(),oddsData(),0,100,20,true));
  setReadings();

  // Refresh only the end of the series during show prep and on show day.
  // If any of the four requests fails or is stale, keep the complete dated snapshot.
  const cutoff = Date.parse('2026-12-18T00:00:00-05:00') / 1000;
  const close = Date.parse('2026-12-16T16:00:00-05:00') / 1000;
  const dayTwo = Date.parse('2026-12-17T00:00:00-05:00') / 1000;
  const saved = J.rows.slice(0,-1);
  let checked = 0;
  async function refresh() {
    const now = Date.now()/1000;
    if (now >= cutoff || now - checked < 180 || now <= J.rows.at(-1)[0]) return;
    checked = now;
    try {
      const feeds = await Promise.all(J.tokens.map(async token => {
        const url = 'https://data-api.polymarket.com/v2/prices-history?tokenId='+token+
          '&interval=1w&bucketSeconds=3600';
        const r = await fetch(url, {signal:AbortSignal.timeout(6500),credentials:'omit',referrerPolicy:'no-referrer'});
        if (!r.ok) throw Error('Price history unavailable');
        const {data} = await r.json();
        if (!Array.isArray(data) || !data.length) throw Error('No quotes');
        return data.filter(p=>Number.isFinite(p.timestamp) && Number.isFinite(p.price)
          && p.price>=0 && p.price<=1 && p.timestamp<=now+30).sort((a,b)=>a.timestamp-b.timestamp);
      }));
      const latest = Math.max(...feeds.map(feed=>feed.at(-1).timestamp));
      if (latest <= J.rows.at(-1)[0] || latest >= cutoff || now-latest>7200) return;
      function sample(t) {
        const result = [t,...feeds.map((feed,i)=>{
          const quote = feed.findLast(p=>p.timestamp<=t);
          if (!quote || t-quote.timestamp > (i%2 ? 43200 : 7200)) throw Error('Stale quote');
          return quote.price;
        })];
        if (basis(result,1)>100 || basis(result,3)>100) throw Error('Invalid sum');
        return result;
      }
      const tail = latest>=dayTwo ? [sample(close),sample(latest)] : [sample(latest)];
      J.rows = [...saved,...tail];
      setReadings();
      const chart = Chart.getChart('hike-odds');
      if (chart && oddsSlide.classList.contains('active')) {
        chart.data.labels = dates();
        chart.data.datasets = oddsData();
        chart.update('none');
      }
    } catch { /* The on-screen timestamp continues to identify the saved data. */ }
  }
  refresh();
  window.addEventListener('deck:change', e=>{ if (e.detail.slide===oddsSlide) refresh(); });
})();
