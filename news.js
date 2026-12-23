import {$,el,F,db,day} from './common.js';
const id=new URLSearchParams(location.search).get('id');
const s=id&&await F.getDoc(F.doc(db,'news',id));
if(!s?.exists()) $('#news').textContent='খবরটি পাওয়া যায়নি।';
else{
  const n=s.data(); document.title=n.title;
  $('#news').replaceChildren(el('h1',n.title),el('small',n.cat+', '+day(n.at)),el('br'));
  if(n.img) $('#news').append(el('img','',{src:n.img,alt:''}));
  $('#news').append(el('p',n.body));
}
