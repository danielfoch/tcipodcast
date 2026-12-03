/* One consistent quarterly series; separately identified market-close estimate. */
(() => {
  const T = Deck.theme, D = window.BUFFETT_DATA;
  Deck.chart('buffett-indicator', () => ({
    type: 'line',
    data: { datasets: [
      {label:'Quarterly reported', data:D.points, borderColor:T.teal, borderWidth:3, pointRadius:0, tension:0},
      {label:'Dec. 2 estimate', data:[D.points.at(-1), {x:2026+335/365,y:231,quarter:'Dec. 2, 2026 estimate'}], borderColor:T.red, borderDash:[7,6], borderWidth:3, pointRadius:5, pointBackgroundColor:T.red}
    ]},
    options:{responsive:true,maintainAspectRatio:false,animation:false,layout:{padding:{top:30,right:22}},
      plugins:{legend:{display:true,position:'bottom',labels:{color:T.text,font:{size:15},boxWidth:24}},tooltip:{callbacks:{title:items=>items[0].raw.quarter,label:c=>c.raw.y.toFixed(1)+'%'}}},
      scales:{x:{type:'linear',min:1970,max:2028,title:{display:true,text:'Year (quarter end)',color:T.muted},ticks:{stepSize:10,callback:v=>String(v),font:{size:16}},grid:{display:false}},
        y:{min:0,max:280,title:{display:true,text:'U.S. company market value / nominal GDP (%)',color:T.muted,font:{size:15}},ticks:{stepSize:50,callback:v=>v+'%',font:{size:16}},grid:{color:T.grid}}}},
    plugins:[{id:'buffettReveal',
      afterInit(chart){
        chart.$reveal = 0;
        let started;
        const frame = now => {
          if (!chart.canvas) return;
          if (started === undefined) started = now;
          chart.$reveal = Math.min(1, (now - started) / 5000);
          chart.draw();
          if (chart.$reveal < 1) chart.$revealFrame = requestAnimationFrame(frame);
        };
        chart.$replay = () => {
          cancelAnimationFrame(chart.$revealFrame);
          started = undefined;
          chart.$reveal = 0;
          chart.$revealFrame = requestAnimationFrame(frame);
        };
        chart.$replay();
      },
      beforeDatasetsDraw(chart){
        const {ctx,chartArea:a} = chart;
        ctx.save(); ctx.beginPath();
        ctx.rect(a.left - 6, a.top - 6, (a.right - a.left + 12) * chart.$reveal, a.bottom - a.top + 12);
        ctx.clip();
      },
      afterDatasetsDraw(chart){
      chart.ctx.restore();
      const {ctx,scales:{x,y}}=chart;
      D.peaks.forEach((p,i)=>{
        const px=x.getPixelForValue(p.x),py=y.getPixelForValue(p.y);
        if (px > chart.chartArea.left - 6 + (chart.chartArea.width + 12) * chart.$reveal) return;
        ctx.save();ctx.fillStyle=T.text;ctx.beginPath();ctx.arc(px,py,4,0,Math.PI*2);ctx.fill();
        ctx.font='700 15px "DM Sans", sans-serif';ctx.textAlign=i>=2?'right':'center';ctx.textBaseline='bottom';
        const label=p.quarter+' · '+p.y.toFixed(1)+'%';
        ctx.lineWidth=5;ctx.strokeStyle=T.bg;ctx.strokeText(label,px,py-12);ctx.fillText(label,px,py-12);ctx.restore();
      });
    }, afterDestroy(chart){ cancelAnimationFrame(chart.$revealFrame); }}]
  }));
  document.getElementById('buffett-replay').addEventListener('click', () => {
    Chart.getChart('buffett-indicator')?.$replay();
  });
})();
