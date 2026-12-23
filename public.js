import {$,el,latest,day,CATS} from './common.js';
$('#list').textContent='খবর লোড হচ্ছে…';
const all=await latest(); let cat='';
if(all.length) $('#ticker').append(el('b','সর্বশেষ'),el('a',all[0].title,{href:'news.html?id='+all[0].id}));
function show(){
  const q=$('#q').value.trim();
  $('#list').replaceChildren(...all.filter(n=>(!cat||n.cat===cat)&&n.title.includes(q)).map(n=>{
    const a=el('a','',{href:'news.html?id='+n.id});
    if(n.img) a.append(el('img','',{src:n.img,alt:''}));
    a.append(el('em',n.cat),el('h3',n.title),el('small',day(n.at)));
    return a;
  }));
  if(!$('#list').children.length) $('#list').textContent='এখনও কোনো খবর নেই।';
}
$('#cats').append(...['',...CATS].map(c=>el('button',c||'সব',{onclick:e=>{cat=c;document.querySelectorAll('#cats button').forEach(b=>b.classList.toggle('on',b===e.target));show()}})));
$('#q').oninput=show; show();
