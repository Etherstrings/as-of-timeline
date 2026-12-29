function instant(s){
 if(typeof s!=='string'||!/^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?(?:Z|[+-]\d\d:\d\d)$/.test(s)||!Number.isFinite(Date.parse(s))||new Date(s.slice(0,10)+'T00:00Z').toISOString().slice(0,10)!==s.slice(0,10))throw Error('Full timestamp with timezone required');
 return Date.parse(s)
}
export function analyze(d){
 if(!Array.isArray(d?.events)||!d.events.length||d.events.length>5000)throw Error('Expected 1–5000 events');
 const cut=instant(d.at),ids=new Set(),current=new Map(),history=[];
 for(const e of d.events){
  if(!e||typeof e.id!=='string'||!e.id||ids.has(e.id)||typeof e.topic!=='string'||!e.topic||!(e.text===null||typeof e.text==='string'))throw Error('Invalid event or duplicate ID');
  ids.add(e.id);
  const time=instant(e.seen),start=instant(e.occurred);
  if(time<start)throw Error('Received before occurrence. Check clocks.');
  if(time<=cut)history.push({id:e.id,topic:e.topic,text:e.text,received:new Date(time).toISOString(),occurred:new Date(start).toISOString(),lagSeconds:(time-start)/1000});
 }
 history.sort((a,b)=>Date.parse(a.received)-Date.parse(b.received));
 for(const e of history)if(e.text===null)current.delete(e.topic);else current.set(e.topic,e);
 return {cutoff:new Date(cut).toISOString(),visible:[...current.values()],history};
}
