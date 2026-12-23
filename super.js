import {$,el,A,F,db,cfg,initializeApp,guard} from './common.js';
const me=await guard(); if(me.role!=='super') location.href='admin.html';
const f=$('#f'); f.hidden=false;
const second=A.getAuth(initializeApp(cfg,'second'));
async function users(){
  const s=await F.getDocs(F.collection(db,'users'));
  $('#users').replaceChildren(...s.docs.map(d=>{
    const u=d.data(), r=el('div','',{className:'row'});
    r.append(el('span',(u.name||'')+' ('+u.role+')'));
    if(u.role!=='super') r.append(el('button','বাদ দিন',{onclick:async()=>{if(confirm('বাদ দেবেন?')){await F.deleteDoc(d.ref);users()}}}));
    return r;
  }));
}
$('#gf').onsubmit=async e=>{
  e.preventDefault(); const g=e.target, id=g.uid.value.trim();
  if(id===me.uid) return alert('এটা আপনার নিজের UID');
  try{ await F.setDoc(F.doc(db,'users',id),{name:g.name.value,role:'admin'}); g.reset(); users(); }
  catch(err){alert('যোগ হয়নি: '+err.message)}
};
f.onsubmit=async e=>{
  e.preventDefault();
  try{
    const {user}=await A.createUserWithEmailAndPassword(second,f.email.value,f.pass.value);
    await F.setDoc(F.doc(db,'users',user.uid),{name:f.name.value,role:'admin'});
    await A.signOut(second); f.reset(); users();
  }catch(err){alert('যোগ হয়নি: '+err.message)}
};
users();
