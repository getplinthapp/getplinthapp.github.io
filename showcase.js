(() => {
  const area = document.querySelector('#showcase');
  const phone = area.querySelector('#phone');
  const tabs = [...area.querySelectorAll('.tabs button')];
  const toggle = area.querySelector('#toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stories = [
    ['No signal on the train? Add a fare offline.', 'The $3.50 fare goes into this app’s local SQLite database.', 'Reopen the app. All three expenses are still there.'],
    ['Your stock list lives on your phone.', 'Close the app and save a backup ZIP to your files.', 'Restore that ZIP into an empty copy of the app.', 'Reopen the shop list. All 42 items are back.'],
    ['Two days of notes in a simple journal.', 'Back up your entries, then update the same app.', 'A new calendar view. The same two entries.']
  ];
  const frames = stories.flatMap((group,app)=>group.map((line,step)=>({line,app,step})));
  let frame = 0, playing = !reduced.matches, visible = false, timer;
  const row = (mark,name,value,added=false) =>
    '<div class="record '+(added?'new':'')+'"><span>'+mark+'</span><b>'+name+'</b>'+value+'</div>';
  const bars = heights => '<div class="bars">'+heights.map(h=>'<span style="height:'+h+'%"></span>').join('')+'</div>';
  const panel = (label,total,graphic) => '<div class="summary"><div>'+label+'<strong>'+total+'</strong></div>'+graphic+'</div>';
  function expenses(step) {
    return panel('Spent today',step?'$21.50':'$18.00',bars([28,52,72,31,83,45,step?99:60])) +
      (step?row('↗','Train fare','$3.50',step===1):'')+row('☕','Coffee','$4.00')+row('◒','Lunch','$14.00');
  }
  function stock(step) {
    if(step===1 || step===2) return panel(step===1?'Storage and backups':'Restore app data','Stockroom','')+
      row('↓','stockroom.zip','Local file',true)+
      '<p>'+(step===1?'App closed. Keep this unencrypted backup private.':'This copy has 0 items. Restoring replaces its data.')+'</p>';
    return panel('Total in stock','42 items',bars([55,100,78]))+
      row('◉','Espresso beans','10',step===3)+row('◫','Filter papers','18',step===3)+row('◡','Ceramic mugs','14',step===3);
  }
  function journal(step) {
    if(step===1) return panel('App details','Daybook','v1')+row('✓','Backup saved','ZIP')+row('↻','daybook-v2.html','Update',true)+'<p>Same installation. Compatible data format.</p>';
    const week=['M','T','W','T','F','S','S'].map((day,i)=>'<span>'+day+'<b class="'+(i===2||i===3?'marked':'')+'">'+(i+8)+'</b></span>').join('');
    return (step?'<div class="week">'+week+'</div>':'')+
      '<div class="entry"><time>THU · JUN 11</time>The first basil leaves appeared on the windowsill.</div><div class="entry"><time>WED · JUN 10</time>Painted the kitchen shelf a soft shade of green.</div>';
  }
  function schedule(){
    clearTimeout(timer);
    toggle.textContent=playing?'Pause':'Play';
    if(playing && visible && !document.hidden) timer=setTimeout(()=>show(frame+1),3600);
  }
  function show(index){
    frame=(index+frames.length)%frames.length;
    const {app,step,line}=frames[frame];
    const title=['Pocket ledger','Stockroom','Daybook'][app];
    const badge=['Offline',step===1||step===2?'Plinth':'On device',step===2?'June · v2':'June · v1'][app];
    const status=[['+ Add train fare · $3.50','✓ Saved on this device','✓ Loaded from SQLite'],
      ['3 products · 42 units','✓ Backup saved','Confirm restore','✓ Restored from backup'],
      ['2 entries · List view','Update from HTML or ZIP','2 entries · Calendar view']][app][step];
    phone.innerHTML='<article class="'+['ledger','stock','diary'][app]+'"><header>'+title+'<i>'+badge+'</i></header>'+
      [expenses,stock,journal][app](step)+'<footer>'+status+'</footer></article>';
    phone.scrollTop=0;
    tabs.forEach((button,i)=>button.setAttribute('aria-pressed',String(app===i)));
    area.querySelector('#story').textContent=line;
    schedule();
  }
  tabs.forEach((button,i)=>button.onclick=()=>show(frames.findIndex(f=>f.app===i)));
  area.querySelector('#back').onclick=()=>{playing=false;show(frame-1)};
  area.querySelector('#forward').onclick=()=>{playing=false;show(frame+1)};
  toggle.onclick=()=>{playing=!playing;schedule()};
  reduced.onchange=()=>{if(reduced.matches){playing=false;schedule()}};
  document.addEventListener('visibilitychange',schedule);
  show(0);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.25}).observe(phone);
})();
