import {$,el,F,db,guard} from './common.js';
const me=await guard(); if(me.role!=='super') location.href='admin.html';
const f=$('#f'); f.hidden=false;
async function users(){
  const s=await F.getDocs(F.collection(db,'admins'));
  $('#users').replaceChildren(...s.docs.map(d=>{
    const r=el('div','',{className:'row'});
    r.append(el('span',d.data().name+' ('+d.id+')'),el('button','বাদ দিন',{onclick:async()=>{if(confirm('বাদ দেবেন?')){await F.deleteDoc(d.ref);users()}}}));
    return r;
  }));
}
f.onsubmit=async e=>{
  e.preventDefault();
  try{ await F.setDoc(F.doc(db,'admins',f.email.value.trim().toLowerCase()),{name:f.name.value}); f.reset(); users(); }
  catch(err){ alert('যোগ হয়নি: '+err.message); }
};
users();
