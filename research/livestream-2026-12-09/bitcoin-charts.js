(function(){
  const d=window.DECK_DATA,t=Deck.theme;
  const dateLabel=s=>new Date(s+'T00:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
  Deck.chart('etf-flows',()=>({type:'bar',data:{labels:d.etfFlows.map(x=>dateLabel(x.date)),datasets:[{label:'Net flows (USD millions)',data:d.etfFlows.map(x=>x.netFlowUsd/1e6),backgroundColor:d.etfFlows.map(x=>x.netFlowUsd>=0?t.teal:t.red),borderRadius:4,maxBarThickness:65}]},options:{responsive:true,maintainAspectRatio:false,animation:Deck.reduce?false:{duration:1300,easing:'easeOutQuart'},plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>(c.parsed.y>=0?'+':'−')+'$'+Math.abs(c.parsed.y).toFixed(1)+'M'}}},scales:{x:{grid:{display:false}},y:{min:-800,max:800,ticks:{stepSize:200},title:{display:true,text:'Daily net flows (USD millions)'},grid:{color:c=>c.tick.value===0?'rgba(253,247,238,.65)':t.grid,lineWidth:c=>c.tick.value===0?2:1}}}}}));
})();
