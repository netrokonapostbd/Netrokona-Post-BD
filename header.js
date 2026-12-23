import {$,el,A,auth,role} from './common.js';
A.onAuthStateChanged(auth,async u=>{
  const box=$('#user');
  if(!u) return box.replaceChildren(el('a','লগইন',{href:'login.html'+(location.pathname.endsWith('news.html')?'?next='+encodeURIComponent('news.html'+location.search):'')}));
  const r=await role(u);
  box.replaceChildren(el('span',(u.displayName||'পাঠক').split(' ')[0]));
  if(r) box.append(el('a','প্যানেল',{href:r==='super'?'super.html':'admin.html'}));
  box.append(el('button','বের হন',{onclick:async()=>{await A.signOut(auth);location.reload()}}));
});
