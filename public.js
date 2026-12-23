import {$,el,latest,day,CATS} from './common.js';
const all=await latest(); let cat='';
function show(){
  const q=$('#q').value.trim();
  $('#list').replaceChildren(...all.filter(n=>(!cat||n.cat===cat)&&n.title.includes(q)).map(n=>{
    const a=el('a','',{href:'news.html?id='+n.id});
    if(n.img) a.append(el('img','',{src:n.img,alt:''}));
    a.append(el('h3',n.title),el('small',n.cat+', '+day(n.at)));
    return a;
  }));
  if(!$('#list').children.length) $('#list').textContent='এখনও কোনো খবর নেই।';
}
$('#cats').append(...['',...CATS].map(c=>el('button',c||'সব',{onclick:()=>{cat=c;show()}})));
$('#q').oninput=show; show();
