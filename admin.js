import {$,el,A,F,auth,db,guard,latest,day,CATS} from './common.js';
const me=await guard(), f=$('#f'); f.hidden=false;
f.cat.append(...CATS.map(c=>el('option',c)));
const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
async function shrink(file){
  if(!file) return '';
  const i=await load(URL.createObjectURL(file)), k=Math.min(1,1080/Math.max(i.width,i.height));
  const c=el('canvas','',{width:i.width*k,height:i.height*k});
  c.getContext('2d').drawImage(i,0,0,c.width,c.height);
  return c.toDataURL('image/jpeg',.7);
}
async function card(n){
  await document.fonts.load("700 60px 'Noto Serif Bengali'",'বাংলা');
  const x=$('#c').getContext('2d'), logo=await load('logo.png');
  x.fillStyle='#0a0a0a'; x.fillRect(0,0,1080,1080);
  if(n.img){const i=await load(n.img),s=Math.max(1080/i.width,680/i.height),w=1080/s,h=680/s;
    x.drawImage(i,(i.width-w)/2,(i.height-h)/2,w,h,0,0,1080,680);}
  x.drawImage(logo,20,20,150,150);
  x.fillStyle='#006a4e'; x.fillRect(0,680,1080,80);
  const text=(t,a,b,size)=>{x.font=`700 ${size}px 'Noto Serif Bengali'`;x.fillStyle='#fff';x.fillText(t,a,b,1000)};
  text('Netrokona Post BD',40,735,42); text(day(n.at),760,735,34);
  let size=64,lines;
  do{x.font=`700 ${size}px 'Noto Serif Bengali'`;lines=[''];
    for(const w of n.title.split(/\s+/)){const t=(lines.at(-1)+' '+w).trim();
      if(x.measureText(t).width>1000&&lines.at(-1))lines.push(w);else lines[lines.length-1]=t}
    size-=4}while(lines.length>3&&size>28);
  lines.forEach((l,i)=>text(l,40,840+i*(size+24),size+4));
  text('বিস্তারিত কমেন্টে',780,1050,32);
}
async function ready(id,n){
  await card(n); $('#done').hidden=false;
  $('#link').value=new URL('news.html?id='+id,location.href).href;
  $('#done').scrollIntoView();
}
async function mine(){
  const list=(await latest()).filter(n=>me.role==='super'||n.by===me.uid);
  $('#mine').replaceChildren(...list.map(n=>{
    const r=el('div','',{className:'row'}), ref=F.doc(db,'news',n.id);
    r.append(el('span',n.title),
      el('button','কার্ড ও লিংক',{onclick:()=>ready(n.id,n)}),
      el('button','সম্পাদনা',{onclick:async()=>{const t=prompt('নতুন শিরোনাম',n.title);if(!t)return;
        const b=prompt('বিস্তারিত',n.body);await F.updateDoc(ref,{title:t,body:b??n.body});mine()}}),
      el('button','মুছুন',{onclick:async()=>{if(confirm('খবরটি মুছবেন?')){await F.deleteDoc(ref);mine()}}}));
    return r;
  }));
}
f.onsubmit=async e=>{
  e.preventDefault(); const b=f.querySelector('button'); b.disabled=true;
  try{
    const n={title:f.title.value.trim(),cat:f.cat.value,body:f.body.value,img:await shrink(f.img.files[0]),by:me.uid};
    const d=await F.addDoc(F.collection(db,'news'),{...n,at:F.serverTimestamp()});
    f.reset(); await ready(d.id,n); mine();
  }catch(err){alert('প্রকাশ হয়নি: '+err.message)}
  b.disabled=false;
};
$('#dl').onclick=()=>el('a','',{href:$('#c').toDataURL(),download:'photocard.png'}).click();
$('#copy').onclick=()=>navigator.clipboard.writeText($('#link').value).then(()=>$('#copy').textContent='কপি হয়েছে');
$('#out').onclick=()=>A.signOut(auth);
mine();
f.img.onchange=()=>{const p=$('#pre'),x=f.img.files[0];p.hidden=!x;if(x)p.src=URL.createObjectURL(x)};
f.onreset=()=>$('#pre').hidden=true;
