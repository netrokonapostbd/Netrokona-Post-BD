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
  const x=$('#c').getContext('2d'), logo=await load('logo.png'), F_=s=>`700 ${s}px 'Noto Serif Bengali'`;
  x.fillStyle='#0b1a14'; x.fillRect(0,0,1080,1080);
  if(n.img){const i=await load(n.img),s=Math.max(1080/i.width,820/i.height),w=1080/s,h=820/s;
    x.drawImage(i,(i.width-w)/2,(i.height-h)/2,w,h,0,0,1080,820);}
  const g=x.createLinearGradient(0,420,0,830);g.addColorStop(0,'rgba(11,26,20,0)');g.addColorStop(1,'#0b1a14');
  x.fillStyle=g;x.fillRect(0,420,1080,412);
  let size=68,lines;
  do{x.font=F_(size);lines=[''];
    for(const w of n.title.split(/\s+/)){const t=(lines.at(-1)+' '+w).trim();
      if(x.measureText(t).width>980&&lines.at(-1))lines.push(w);else lines[lines.length-1]=t}
    size-=4}while(lines.length>3&&size>28);
  size+=4; const lh=size*1.4, top=950-lines.length*lh;
  x.font=F_(34); const cat=n.cat||f.cat.value, cw=x.measureText(cat).width+48;
  x.fillStyle='#f42a41';x.fillRect(50,top-84,cw,60);x.fillStyle='#fff';x.fillText(cat,74,top-42);
  x.font=F_(size); lines.forEach((l,i)=>x.fillText(l,50,top+size+i*lh,980));
  x.save();x.beginPath();x.arc(115,115,75,0,7);x.clip();x.drawImage(logo,40,40,150,150);x.restore();
  x.lineWidth=6;x.strokeStyle='#fff';x.beginPath();x.arc(115,115,76,0,7);x.stroke();
  x.fillStyle='#fff';x.fillRect(790,40,250,62);x.fillStyle='#0b1a14';x.font=F_(28);x.textAlign='center';x.fillText(day(n.at),915,82,230);
  x.fillStyle='#006a4e';x.fillRect(0,985,1080,95);x.fillStyle='#f42a41';x.fillRect(0,979,1080,6);
  x.fillStyle='#fff';x.textAlign='left';x.font=F_(36);x.fillText('নেত্রকোণা পোস্ট',50,1046);
  x.textAlign='right';x.fillStyle='#ffd45c';x.fillText('বিস্তারিত কমেন্টে ▼',1030,1046);x.textAlign='left';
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

for(const k of ['title','body']){
  f[k].value=localStorage['draft_'+k]||'';
  f[k].addEventListener('input',()=>localStorage['draft_'+k]=f[k].value);
}
f.addEventListener('reset',()=>{delete localStorage.draft_title;delete localStorage.draft_body});
f.querySelector('button').before(el('button','👁 প্রকাশের আগে কার্ড দেখুন',{type:'button',onclick:async()=>{
  if(!f.title.value.trim()) return alert('আগে শিরোনাম লিখুন');
  await card({title:f.title.value.trim(),img:await shrink(f.img.files[0])});
  $('#link').value=''; $('#done').hidden=false; $('#done').scrollIntoView();
}}));
$('#copy').after(
  el('button','💬 কমেন্টের লেখা কপি করুন',{onclick:e=>{const url=$('#link').value;
    if(!url) return alert('আগে খবর প্রকাশ করুন');
    navigator.clipboard.writeText('বিস্তারিত পড়ুন 👇\n'+url).then(()=>e.target.textContent='✔ কপি হয়েছে')}}),
  el('button','📘 ফেসবুক পেজ খুলুন',{onclick:()=>open('https://www.facebook.com/profile.php?id=61597591426173')}));
$('#mine').before(el('input','',{type:'search',placeholder:'নিজের খবর খুঁজুন',oninput:e=>{
  for(const r of $('#mine').children) r.hidden=!r.firstChild.textContent.includes(e.target.value.trim())}}));
