// Plot dates on a linear calendar axis so holidays and shorter months keep their true spacing.
(function () {
  const raw = window.DECK_DATA.markets;
  const css = getComputedStyle(document.documentElement);
  const ink = name => css.getPropertyValue('--' + name).trim();
  const day = iso => Date.parse(iso + 'T00:00:00Z') / 86400000;
  const compact = () => innerWidth < 910;
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const dateOf = x => new Date(x * 86400000);
  const longDate = x => dateOf(x).toLocaleDateString('en-US',
    {timeZone:'UTC',month:'short',day:'numeric',year:'numeric'});
  const mobileFont = () => Math.min(21,Math.max(12,Math.round(innerWidth/88)));
  function ticks(rows, mode) {
    const first = rows[0][0], last = rows.at(-1)[0];
    if (mode === 'tech') {
      return [0,4,8,11].map(i=>({value:day(rows[i][0])}));
    }
    const result = [];
    const stride = mode==='dxy' ? (compact()?12:6) : (compact()?3:2);
    let date = dateOf(day(first));
    while (date.getTime()/86400000 < day(last)-6) {
      result.push({value:date.getTime()/86400000});
      date.setUTCMonth(date.getUTCMonth()+stride);
    }
    result.push({value:day(last)});
    return result;
  }
  const axisDate = (x,mode) => {
    const d = dateOf(x), month=d.getUTCMonth(), year=String(d.getUTCFullYear()).slice(-2);
    return months[month] + ((month === 11 || mode==='dxy' || (mode==='tech' && month===10)) ? ' ’'+year:'');
  };

  // Place the dated high on the data point when the animated path reaches it.
  const highLabel = (index, label) => ({
    id:'highLabel',
    afterDatasetsDraw(c) {
      const {ctx,chartArea:a} = c;
      const p=c.getDatasetMeta(0).data[index];
      if (!p || !a || a.width < 420) return;
      const progress=Deck.reduce ? 1 : (performance.now()-c.progressiveStart-180)/1550;
      if ((p.x-a.left+12)/(a.width+24) > progress) return;
      ctx.save();
      ctx.font='700 '+mobileFont()+'px "DM Sans",sans-serif';
      ctx.fillStyle=ink('gold');
      ctx.textBaseline='bottom';
      const dx=ctx.measureText(label).width;
      const x=Math.min(a.right-dx,Math.max(a.left,p.x-dx/2));
      ctx.fillText(label,x,p.y-14);
      ctx.restore();
    }
  });

  function graph(rows, series, opt) {
    const isInset=opt.mode==='tech';
    const a=day(rows[0][0]), b=day(rows.at(-1)[0]);
    const font={family:'"DM Sans", sans-serif',size:Math.max(11,mobileFont()-(isInset?3:0)),weight:'500'};
    const labelStyle={color:'#c3d6e4',font,padding:isInset?4:8};
    const plugins=[Deck.lineReveal];
    const peak=opt.high ? rows.reduce((j,r,i)=>r[1]>rows[j][1]?i:j,0) : -1;
    if (peak>=0) plugins.push(highLabel(peak,opt.high));
    const data=series.map(([column,label,colour])=>({
      label, data:rows.map(r=>({x:day(r[0]),y:r[column]})),
      borderColor:ink(colour),backgroundColor:ink(colour),
      borderWidth:isInset?3.2:compact()?2.4:3.8,
      borderJoinStyle:'round',clip:10,tension:0,pointHitRadius:8,pointHoverRadius:6,
      pointBackgroundColor:c=>c.dataIndex===peak?ink('gold'):ink(colour),
      pointBorderColor:ink('bg'),pointBorderWidth:1.5,
      pointRadius:c=>c.dataIndex===rows.length-1 || c.dataIndex===peak ?
        (compact()||isInset?4.5:6.5) : isInset?3.2:0
    }));
    return {
      type:'line',plugins,data:{datasets:data},
      options:{
        normalized:true,parsing:false,responsive:true,maintainAspectRatio:false,animation:false,
        interaction:{intersect:false,mode:'index',axis:'x'},
        layout:{padding:{top:opt.high?16:7,right:6,left:2,bottom:0}},
        plugins:{
          legend:{display:false},
          tooltip:{padding:12,titleFont:font,bodyFont:font,usePointStyle:true,callbacks:{
            title(items) {
              const row=items[0];
              const time=row.parsed.x;
              if (isInset) return dateOf(time).toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'})+' (estimate)';
              if (opt.mode==='credit' && row.dataIndex>0 && row.dataIndex<rows.length-1)
                return 'Weekly average to '+longDate(time);
              return longDate(time);
            },
            label:c=>c.dataset.label+'  '+opt.tooltip(c.parsed.y)
          }}
        },
        scales:{
          x:{type:'linear',min:a,max:b,border:{display:false},grid:{display:false},
            afterBuildTicks:scale=>{scale.ticks=ticks(rows,opt.mode);},
            ticks:{...labelStyle,maxRotation:0,autoSkip:false,callback:x=>axisDate(x,opt.mode)}},
          y:{type:'linear',min:opt.min,max:opt.max,border:{display:false},
            grid:{drawTicks:false,color:ctx=>ctx.tick.value===opt.guide?'rgba(255,209,120,.64)':'rgba(181,207,222,.20)'},
            ticks:{...labelStyle,stepSize:opt.step,callback:opt.tick}}
        }
      }
    };
  }
  Deck.chart('yield-history',()=>graph(raw.yields,[
    [3,'U.S. 10-year','coral'],[2,'U.S. 2-year','gold'],[1,'Canada 5-year','aqua']
  ],{mode:'bonds',min:2.5,max:5.5,step:0.5,tick:v=>v.toFixed(1)+'%',tooltip:v=>v.toFixed(2)+'%'}));
  const bp=v=>v+' bp';
  Deck.chart('spread-history',()=>graph(raw.spreads,[
    [2,'High yield','coral'],[1,'Investment grade','aqua']
  ],{mode:'credit',min:0,max:400,step:50,tick:v=>v,tooltip:bp}));
  Deck.chart('tech-history',()=>graph(raw.tech,[
    [1,'Above Bloomberg IG','gold']
  ],{mode:'tech',min:0,max:50,step:10,tick:v=>v,tooltip:v=>'≈'+bp(v)}));
  Deck.chart('cad-history',()=>graph(raw.cad,[
    [1,'U.S. cents per C$1','aqua']
  ],{mode:'cad',min:69,max:75,step:1,guide:70,high:'Jan 29, 2026  ·  73.99¢',
    tick:v=>v+'¢',tooltip:v=>v.toFixed(2)+'¢'}));
  Deck.chart('dxy-history',()=>graph(raw.dollar,[
    [1,'DXY','aqua']
  ],{mode:'dxy',min:92,max:116,step:4,high:'Sep 27, 2022  ·  114.11',
    tick:v=>v,tooltip:v=>v.toFixed(2)}));
})();
