import {$,A,auth,role} from './common.js';
await auth.authStateReady();
const r0=auth.currentUser&&await role(auth.currentUser);
if(r0) location.replace(r0==='super'?'super.html':'admin.html');
$('#g').onclick=async()=>{
  $('#msg').textContent='যাচাই হচ্ছে…';
  try{
    const {user}=await A.signInWithPopup(auth,new A.GoogleAuthProvider());
    const r=await role(user);
    const next=new URLSearchParams(location.search).get('next')||'';
    location.href=r?(r==='super'?'super.html':'admin.html'):(/^news\.html\?id=\w+$/.test(next)?next:'index.html');
  }catch(err){ $('#msg').textContent='লগইন হয়নি: '+err.code; }
};
