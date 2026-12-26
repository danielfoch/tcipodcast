/* Weekly YTD returns and daily drawdowns, each in local currency. */
(function () {
  const samples = window.DECK_DATA.equities;
  const palette = {
    red:'#ff7781', gold:'#ffce69', teal:'#51dce3', lilac:'#cca7ff',
    green:'#ace67e', white:'#fdf7ee'
  };
  // Columns match equity-data.js. The legend and hover values come from the plotted rows.
  const groups = {
    canadaBanks: [
      ['Bank of Montreal','BMO','gold'],
      ['Scotiabank','BNS','red'],
      ['Royal Bank','RY','teal'],
      ['CIBC','CM','lilac'],
      ['TD Bank','TD','white'],
      ['National Bank','NA','green']
    ],
    usBanks: [
      ['Goldman Sachs','GS','gold'],
      ['Bank of America','BAC','red'],
      ['Citigroup','C','teal'],
      ['Wells Fargo','WFC','lilac'],
      ['JPMorgan Chase','JPM','green']
    ],
    indexes: [
      ['S&P/TSX Composite','CAD','red'],
      ['S&P 500','USD','teal'],
      ['Nasdaq Composite','USD','gold']
    ],
    cloud: [
      ['Amazon','AMZN','gold'],
      ['Meta','META','teal'],
      ['Microsoft','MSFT','lilac'],
      ['Alphabet','GOOGL','green'],
      ['Oracle','ORCL','red']
    ],
    chips: [
      ['Micron','MU','gold'],
      ['SK hynix','000660 · KRW','red'],
      ['ASML','ASML','lilac'],
      ['VanEck Semiconductor ETF','SMH','teal'],
      ['Broadcom','AVGO','white'],
      ['Nvidia','NVDA','green']
    ]
  };
  // Match the YTD slide's company order, colours and fund line style.
  groups.drawdowns=groups.chips;
  const isBank=group=>group==='canadaBanks'||group==='usBanks';
  const peakLabels=['Jun 25','Jun 22','Jun 30','Jun 22','Jun 2','Oct 6'];
  const percent = (v,d=1) => (v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(d)+'%';
  const small = () => innerWidth <= 900;
  const utcDay = str => Date.parse(str+'T00:00:00Z')/86400000;
  const date = day => new Date(day*86400000);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  // A consistent calendar scale for all YTD slides. January starts beside the year-end baseline.
  const xticks = () => months.flatMap((m,i) => (small() && i%2) ? [] :
    [{value:Date.UTC(2026,i,1)/86400000}]);
  const drawdownTicks=rows=>{
    const midYear=small()?[2,5,8]:[1,3,5,7,9];
    return [utcDay(rows[0][0]),...midYear.map(i=>Date.UTC(2026,i,1)/86400000),
      utcDay(rows.at(-1)[0])].map(value=>({value}));
  };
  function bounds(rows, visible) {
    // Keep zero in the same place for the two bank slides. Zoom when a presenter filters lines.
    const bankGroup=rows===samples.canadaBanks || rows===samples.usBanks;
    if (bankGroup && visible.length===rows[0].length-1) return {min:-35,max:0,step:5};
    const values=rows.flatMap(r=>visible.map(i=>r[i+1]));
    const lo=Math.min(0,...values), hi=Math.max(0,...values);
    const step=[2,2.5,5,10,15,20,25,50,100].find(v=>(hi-lo)/v<=8) || 100;
    return {min:Math.floor(lo/step)*step, max:Math.ceil(hi/step)*step, step};
  }

  function graph(group, rows, names, key) {
    const dd=group==='drawdowns', bank=isBank(group);
    const labelSize=Math.max(12,Math.min(21,Math.round(innerWidth/88)));
    const font={family:'"DM Sans", sans-serif',size:labelSize,weight:'500'};
    const labels={color:'#c2d7e4',font,padding:small()?4:8};
    const range=bounds(rows,names.map((_,i)=>i));
    const lines = names.map(([label,ticker,tint],i)=>({
      label,
      data:rows.map(r=>({x:utcDay(r[0]),y:r[i+1]})),
      borderColor:palette[tint],backgroundColor:palette[tint],clip:10,
      pointBorderColor:'#081b29',pointBorderWidth:1.4,
      borderWidth:dd||bank?(i===0?3.5:2.3):small()?2.3:group==='indexes'?4:3.4,
      pointRadius:c=>c.dataIndex===rows.length-1?(small()?3.5:5.8):0,
      pointHoverRadius:6,pointHitRadius:7,borderJoinStyle:'round',tension:0,
      borderDash:ticker==='SMH'?[10,5]:[]
    }));
    key.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed','true'));
    return {
      type:'line', plugins:[Deck.lineReveal],data:{datasets:lines},
      options:{
        responsive:true,maintainAspectRatio:false,parsing:false,normalized:true,animation:false,
        layout:{padding:{top:8,right:16,bottom:0,left:0}},
        interaction:{intersect:false,mode:'index',axis:'x'},
        plugins:{legend:{display:false},tooltip:{
          itemSort:(a,b)=>bank?a.parsed.y-b.parsed.y:b.parsed.y-a.parsed.y, padding:13, titleFont:font,bodyFont:font,
          usePointStyle:true,callbacks:{
            title:items=>date(items[0].parsed.x).toLocaleDateString('en-US',
              {timeZone:'UTC',month:'short',day:'numeric',year:'numeric'}),
            label:item=>item.dataset.label+'  '+percent(item.parsed.y,2)
          }
        }},
        scales:{
          x:{type:'linear',min:bank?utcDay('2026-01-01'):utcDay(rows[0][0]),max:utcDay(rows.at(-1)[0]),
            afterBuildTicks:s=>{s.ticks=dd?drawdownTicks(rows):xticks();},border:{display:false},grid:{display:false},
            ticks:{...labels,autoSkip:false,maxRotation:0,callback:n=>{
              const t=date(n);
              if(dd && t.getUTCMonth()===11) return 'Dec ’'+String(t.getUTCFullYear()).slice(-2);
              return months[t.getUTCMonth()];
            }}},
          y:{min:range.min,max:range.max,border:{display:false},
            grid:{drawTicks:false,color:c=>c.tick.value===0?'#96afbf':'rgba(181,207,222,.18)',
              lineWidth:c=>c.tick.value===0?1.9:1},
            ticks:{...labels,stepSize:range.step,callback:v=>v===0?'0%':percent(v,Number.isInteger(v)?0:1)}}
        }
      }
    };
  }

  for (const [group,names] of Object.entries(groups)) {
    const id='returns-'+group;
    const el=document.getElementById(id);
    const key=el.closest('section').querySelector('.equity-key');
    const rows=samples[group];
    const controls=[];
    const reset=() => names.map((_,j)=>j);
    function select(i) {
      const chart=Chart.getChart(el);
      if (!chart) return;
      let visible=reset().filter(j=>chart.isDatasetVisible(j)!==(j===i));
      if (!visible.length) visible=reset();
      for (const [j,b] of controls.entries()) {
        chart.setDatasetVisibility(j,visible.includes(j));
        b.setAttribute('aria-pressed',String(visible.includes(j)));
      }
      const {min,max,step}=bounds(rows,visible);
      Object.assign(chart.options.scales.y,{min,max});
      chart.options.scales.y.ticks.stepSize=step;
      chart.update('none');
    }
    names.forEach(([name,ticker,tint],i)=>{
      const button=document.createElement('button');
      button.type='button';
      button.className='return-row reveal'+(ticker==='SMH'?' benchmark':'');
      button.style.setProperty('--line',palette[tint]);
      button.setAttribute('aria-pressed','true');
      button.setAttribute('aria-controls',id);
      button.title='Show or hide '+name;
      const title=document.createElement('span');
      title.className='return-name';
      title.textContent=group==='drawdowns' && ticker==='SMH'?'VanEck SMH':name;
      const sub=document.createElement('span');
      sub.className='return-symbol';
      if (isBank(group)) {
        const peak=rows.findLast(row=>row[i+1]===0);
        const stamp=date(utcDay(peak[0])).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
        sub.textContent=ticker+' · Peak '+stamp;
      } else {
        sub.textContent=group==='drawdowns'?'Peak · '+peakLabels[i]:ticker;
      }
      const value=document.createElement('strong');
      value.textContent=percent(rows.at(-1)[i+1]);
      button.append(title,sub,value);
      button.addEventListener('click',()=>select(i));
      button.addEventListener('keydown',e=>{if(e.key===' ') e.stopPropagation();});
      controls.push(button);
      key.appendChild(button);
    });
    // Keep the colour and data column tied to the bank when the ranking changes.
    if (isBank(group)) {
      const latest=rows.at(-1);
      const order=controls.map((_,i)=>i).sort((a,b)=>latest[a+1]-latest[b+1]);
      key.append(...order.map(i=>controls[i]));
    }
    Deck.chart(id,()=>graph(group,rows,names,key));
  }
})();
