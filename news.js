import {$,el,F,db,day,auth,latest} from './common.js';
const id=new URLSearchParams(location.search).get('id');
const s=id&&await F.getDoc(F.doc(db,'news',id));
if(!s?.exists()) $('#news').textContent='খবরটি পাওয়া যায়নি।';
else{
  const n=s.data(); document.title=n.title;
  $('#news').replaceChildren(el('h1',n.title),el('small',n.cat+', '+day(n.at)),el('br'));
  if(n.img) $('#news').append(el('img','',{src:n.img,alt:''}));
  $('#news').append(el('p',n.body));
  const url=location.href, share=el('div','',{className:'row'});
  share.append(el('button','Facebook-এ শেয়ার',{onclick:()=>open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url))}),
    el('button','লিংক কপি',{onclick:e=>navigator.clipboard.writeText(url).then(()=>e.target.textContent='কপি হয়েছে')}));
  $('#news').append(share,el('a','আরও খবর পড়ুন',{href:'index.html'}));
  await auth.authStateReady();
  const u=auth.currentUser, likes=F.collection(db,'news',id,'likes'), com=F.collection(db,'news',id,'comments');
  const need=()=>location.href='login.html?next='+encodeURIComponent('news.html?id='+id);
  const like=el('button','',{onclick:async()=>{if(!u)return need();const d=F.doc(likes,u.uid);
    (await F.getDoc(d)).exists()?await F.deleteDoc(d):await F.setDoc(d,{on:true});count()}});
  const count=async()=>like.textContent='❤ পছন্দ '+(await F.getDocs(likes)).size.toLocaleString('bn-BD');
  const list=el('div'), input=el('textarea','',{placeholder:'আপনার মন্তব্য লিখুন',maxLength:500,rows:3});
  const load=async()=>list.replaceChildren(...(await F.getDocs(F.query(com,F.orderBy('at','desc'),F.limit(50)))).docs.map(d=>{
    const c=d.data(), r=el('div','',{className:'row'});
    r.append(el('span',c.name+': '+c.text));
    if(u?.uid===c.uid) r.append(el('button','মুছুন',{onclick:async()=>{await F.deleteDoc(d.ref);load()}}));
    return r;
  }));
  const send=el('button',u?'মন্তব্য করুন':'মন্তব্য করতে লগইন করুন',{onclick:async()=>{
    if(!u)return need(); const text=input.value.trim(); if(!text)return;
    send.disabled=true;
    try{await F.addDoc(com,{uid:u.uid,name:u.displayName,text,at:F.serverTimestamp()});input.value='';await load()}
    catch(e){alert('মন্তব্য যায়নি: '+e.code)}
    send.disabled=false;
  }});
  const box=el('section'); box.append(like,el('h2','মন্তব্য'),...(u?[input]:[]),send,list);
  $('#news').after(box); count(); load();
  const rel=(await latest()).filter(x=>x.id!==id&&x.cat===n.cat).slice(0,4);
  if(rel.length){const r=el('section');r.append(el('h2','সম্পর্কিত খবর'),...rel.map(x=>el('a',x.title,{href:'news.html?id='+x.id,className:'row'})));box.after(r)}
}
