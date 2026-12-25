import {$,el,latest,day,CATS} from './common.js';
const list=$('#list'); list.textContent='খবর লোড হচ্ছে…';
const all=await latest(); let cat='';
if(all.length) $('#ticker').append(el('b','সর্বশেষ'),el('a',all[0].title,{href:'news.html?id='+all[0].id}));
const item=(n,cls)=>{
  const a=el('a','',{href:'news.html?id='+n.id,className:cls}), t=el('div');
  if(n.img) a.append(el('img','',{src:n.img,alt:'',loading:'lazy'}));
  t.append(el('h3',n.title),el('small',n.cat+' • '+day(n.at))); a.append(t); return a;
};
const block=(title,cls,...kids)=>{const s=el('section','',{className:cls});s.append(el('h2',title),...kids);return s};
function show(){
  const q=$('#q').value.trim();
  const found=all.filter(n=>(!cat||n.cat===cat)&&n.title.includes(q));
  if(!found.length) return list.textContent='এখনও কোনো খবর নেই।';
  if(cat||q) return list.replaceChildren(block(cat||'খোঁজার ফল','cards',...found.map(n=>item(n,'card'))));
  const top=el('div','',{className:'top'});
  top.append(item(found[0],'lead'),block('সর্বশেষ','side',...found.slice(1,6).map(n=>item(n,'mini'))));
  list.replaceChildren(top,...CATS.map(c=>[c,found.filter(n=>n.cat===c).slice(0,4)]).filter(x=>x[1].length)
    .map(([c,ns])=>block(c,'cards',...ns.map(n=>item(n,'card')))));
}
$('#cats').append(...['',...CATS].map(c=>el('button',c||'প্রচ্ছদ',{className:c?'':'on',onclick:e=>{
  cat=c;document.querySelectorAll('#cats button').forEach(b=>b.classList.toggle('on',b===e.target));show()}})));
$('#q').oninput=show; show();

const sheet=el('div','',{id:'sheet',hidden:true});
sheet.append(...['',...CATS].map((c,i)=>el('button',c||'প্রচ্ছদ',{onclick:()=>{$('#cats').children[i].click();sheet.hidden=true;scrollTo(0,0)}})));
const bar=el('div','',{id:'bar'}), root=document.documentElement;
const btn=(t,fn)=>el('button',t,{onclick:fn});
bar.append(
  btn('🏠 হোম',()=>{sheet.hidden=true;$('#q').value='';$('#cats').children[0].click();scrollTo(0,0)}),
  btn('☰ বিভাগ',()=>sheet.hidden=!sheet.hidden),
  btn('🔍 খোঁজ',()=>{sheet.hidden=true;scrollTo(0,0);$('#q').focus()}),
  btn('🌓 রং',()=>{const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
    root.dataset.theme=localStorage.theme=dark?'light':'dark'}),
  btn('↗ শেয়ার',()=>navigator.share?navigator.share({title:'Netrokona Post BD',url:location.href}).catch(()=>{}):navigator.clipboard.writeText(location.href).then(()=>alert('লিংক কপি হয়েছে'))));
document.body.append(sheet,bar);
