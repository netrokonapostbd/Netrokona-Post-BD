import cfg from './config.js';
const V='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
export const {initializeApp}=await import(V+'app.js');
export const A=await import(V+'auth.js');
export const F=await import(V+'firestore.js');
export {cfg};
const app=initializeApp(cfg);
export const auth=A.getAuth(app), db=F.getFirestore(app);
export const $=s=>document.querySelector(s);
export const CATS=['নেত্রকোণা','পূর্বধলা','বাংলাদেশ','রাজনীতি','আন্তর্জাতিক','অর্থনীতি','খেলা','শিক্ষা','বিনোদন','স্বাস্থ্য','কৃষি','প্রযুক্তি','ধর্ম','চাকরি','অপরাধ','মতামত'];
export const day=t=>(t?t.toDate():new Date()).toLocaleDateString('bn-BD',{day:'numeric',month:'long',year:'numeric'});
export const el=(tag,text='',props={})=>Object.assign(document.createElement(tag),{textContent:text},props);
export const latest=async()=>(await F.getDocs(F.query(F.collection(db,'news'),F.orderBy('at','desc'),F.limit(50)))).docs.map(d=>({id:d.id,...d.data()}));
export async function role(u){
  try{ await F.getDocs(F.collection(db,'admins')); return 'super'; }catch{}
  try{ return (await F.getDoc(F.doc(db,'admins',u.email.toLowerCase()))).exists()?'admin':null; }catch{ return null; }
}
export const guard=()=>new Promise(ok=>A.onAuthStateChanged(auth,async u=>{
  const r=u&&await role(u);
  if(!r) return location.href='login.html';
  ok({uid:u.uid,role:r});
}));
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
document.querySelector('footer')?.append(Object.assign(document.createElement('a'),{href:'about.html',textContent:'আমাদের কথা ও গোপনীয়তা'}));
if(localStorage.theme) document.documentElement.dataset.theme=localStorage.theme;
