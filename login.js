import {$,A,F,auth,db} from './common.js';
async function enter(signIn){
  try{
    const {user}=await signIn();
    const s=await F.getDoc(F.doc(db,'users',user.uid));
    if(s.exists()) location.href=s.data().role==='super'?'super.html':'admin.html';
    else $('#msg').textContent='অনুমতি নেই। এই UID প্রধান অ্যাডমিনকে দিন: '+user.uid;
  }catch(err){ $('#msg').textContent='লগইন হয়নি: '+err.code; }
}
$('#f').onsubmit=e=>{e.preventDefault();const f=e.target;
  enter(()=>A.signInWithEmailAndPassword(auth,f.email.value,f.pass.value))};
$('#g').onclick=()=>enter(()=>A.signInWithPopup(auth,new A.GoogleAuthProvider()));
