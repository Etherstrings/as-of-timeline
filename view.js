function view(){
 const r=result,times=input.events.map(e=>Date.parse(e.seen)),cut=Date.parse(r.cutoff),bj=x=>new Date(Date.parse(x)+8*3600000).toISOString().slice(0,19).replace('T',' ');
 const lo=Math.min(cut,...times),hi=Math.max(cut,...times);
 $('stage').innerHTML=cards(title(t('已知的最新版本','Known at this instant'))+slider(t('北京时间','UTC+8'),'cut',lo-1000,hi,1,cut)+note(bj(r.cutoff)+'  UTC+8')+table(t(['话题','内容','到达时间'],['Topic','Message','Arrival']),r.visible.map(e=>[e.topic,e.text,bj(e.received).slice(11)]))+'<div class="actions"><button id="prev">← '+t('上一条','Previous')+'</button> <button id="next">'+t('下一条','Next')+' →</button></div>',t('当前可见话题','Visible topics'),String(r.visible.length),r.visible.find(e=>e.topic==='score')?.text||r.cutoff,[[t('已到达','Received'),r.history.length],['UTC',r.cutoff.slice(11,19)],[t('已撤回记录','Retractions'),r.history.filter(e=>e.text===null).length]])+
 '<div class="card extra">'+title(t('到达历史 · 北京时间','Arrivals · UTC+8'))+table(t(['事件时间','收到时间','延迟秒','内容'],['Occurred','Seen','Lag (s)','Message']),r.history.map(e=>[bj(e.occurred),bj(e.received),e.lagSeconds,e.text??t('已撤回','Retracted')]))+'</div>';
 const jump=ms=>update({at:new Date(ms).toISOString()});
 $('cut').oninput=()=>{$('cut').previousElementSibling.querySelector('b').textContent=bj(new Date(+$('cut').value).toISOString()).slice(11)};
 $('cut').previousElementSibling.querySelector('b').textContent=bj(r.cutoff).slice(11);
 $('cut').onchange=()=>jump(+$('cut').value);
 const before=times.filter(v=>v<cut),after=times.filter(v=>v>cut);
 $('prev').disabled=!before.length;$('next').disabled=!after.length;
 $('prev').onclick=()=>jump(Math.max(...before));$('next').onclick=()=>jump(Math.min(...after));
}
