/* Design Lab — project data, portfolio, viewer, navigation and contact form. */
const P={
 foyer:{t:'Entrance foyer',l:'Residential · Premium',c:['residential','premium'],i:[['foyer.png','Entrance foyer with a backlit stone panel']],
  o:'A home entrance that works as a first impression, with a stone-finish feature panel, timber slats and planters leading the eye inward.',
  d:'Warm indirect lighting, natural stone patterns and fluted timber create a calm threshold, with a display niche as the focal point.'},
 'living-room':{t:'Living room feature wall',l:'Residential · Premium',c:['residential','premium'],i:[['living-room.png','Living room feature wall with marble-finish panel']],
  o:'A living room organised around a single feature wall that combines the television, display storage and a low media unit.',
  d:'A marble-finish backdrop is framed by fluted timber and a backlit display niche, with soft cove lighting and a patterned wallpaper accent in the passage beyond.'},
 office:{t:'Office interior',l:'Commercial',c:['commercial'],i:[['office-desks.png','Office desks under fluted glass cabinets'],['office-workstations.png','Office workstations'],['office-meeting-room.png','Meeting room with glass-top table']],
  o:'A compact office with workstations, concealed document storage and a separate meeting room.',
  d:'Light timber laminates, fluted glass shutters in slim black frames and textured carpet tiles keep the workspace organised and calm. The meeting room adds panelled walls, linear lighting and a frosted glass-top table.'},
 cafeteria:{t:'Cafeteria interior',l:'Commercial',c:['commercial'],i:[['cafeteria-seating.png','Cafeteria with orange chairs'],['cafeteria-wide.png','Cafeteria with pendant lights']],
  o:'A cafeteria with fixed table seating, counter stools and a glazed partition to the adjoining space.',
  d:'A black-and-white chevron floor, orange seating and black pendants set the mood, while coloured ceiling baffles and frosted glass patterns add rhythm without crowding the room.'}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* images that are not yet in assets/images show a quiet placeholder instead of a broken icon */
document.addEventListener('error',e=>{const im=e.target;if(im.tagName!=='IMG')return;const t=im.closest('.tile');if(t){t.dataset.alt=im.alt;t.classList.add('missing')}},true);
/* portfolio grid */
const grid=$('#grid');
Object.entries(P).forEach(([k,p])=>p.i.forEach(([src,alt],n)=>{
 const b=document.createElement('button');b.className='tile';b.dataset.open=k+':'+n;b.dataset.c=p.c.join(' ');
 b.innerHTML=`<img src="assets/images/${src}" alt="${alt}" loading="lazy"><figcaption><b>${p.t}</b>${p.l}</figcaption>`;grid.append(b)}));
function filter(f){$$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));let n=0;
 $$('#grid .tile').forEach(t=>{const h=f!=='all'&&!t.dataset.c.split(' ').includes(f);t.hidden=h;if(!h)n++});
 $('#count').textContent=n+(n===1?' photograph':' photographs')}
$$('.filters button').forEach(b=>b.onclick=()=>filter(b.dataset.f));
$$('[data-filter]').forEach(b=>b.onclick=()=>{filter(b.dataset.filter);$('#portfolio').scrollIntoView()});
filter('all');
/* viewer */
let cur,idx,opener;const v=$('#viewer');
function show(){const p=P[cur],[src,alt]=p.i[idx];$('#vimg').src='assets/images/'+src;$('#vimg').alt=alt;
 $('#cat').textContent=p.l;$('#vt').textContent=p.t;$('#vo').textContent=p.o;$('#vd').textContent=p.d;
 $('#vc').textContent=`Image ${idx+1} of ${p.i.length}`;$('#prev').hidden=$('#next').hidden=p.i.length<2}
function step(d){const n=P[cur].i.length;idx=(idx+d+n)%n;show()}
document.addEventListener('click',e=>{const t=e.target.closest('[data-open]');if(!t)return;
 [cur,idx]=t.dataset.open.split(':');idx=+idx;opener=t;show();v.classList.add('on');document.body.style.overflow='hidden';$('#close').focus()});
function closeV(){v.classList.remove('on');document.body.style.overflow='';opener&&opener.focus()}
$('#close').onclick=closeV;$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
$('#vcta').onclick=closeV;
document.addEventListener('keydown',e=>{if(!v.classList.contains('on'))return;
 if(e.key==='Escape')closeV();if(e.key==='ArrowLeft'&&P[cur].i.length>1)step(-1);if(e.key==='ArrowRight'&&P[cur].i.length>1)step(1);
 if(e.key==='Tab'){const f=$$('#viewer button:not([hidden]),#viewer a').filter(x=>x.offsetParent);const a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
let sx=null;const st=$('.stage');
st.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
st.addEventListener('touchend',e=>{if(sx===null||P[cur].i.length<2)return;const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)step(d<0?1:-1);sx=null});
/* nav */
const nav=$('#nav'),bg=$('#burger');
function menu(o){nav.classList.toggle('on',o);bg.setAttribute('aria-expanded',o);bg.textContent=o?'Close':'Menu'}
bg.onclick=()=>menu(!nav.classList.contains('on'));
nav.onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);bg.focus()}});
addEventListener('scroll',()=>$('header').classList.toggle('s',scrollY>20),{passive:true});
const links=$$('nav a[href^="#"]:not(.btn)');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
 $$('main section').forEach(s=>io.observe(s))}
$('#yr').textContent=new Date().getFullYear();
/* contact form */
const F=$('#form');
function bad(el,msg){el.setAttribute('aria-invalid',!!msg);el.closest('.f').querySelector('.err').textContent=msg||'';return !msg}
F.addEventListener('submit',e=>{e.preventDefault();
 const n=$('#n'),p=$('#p'),em=$('#e'),t=$('#t'),note=$('#note');
 const digits=p.value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
 const ok=[bad(n,n.value.trim().length<2?'Enter your name.':''),
  bad(p,digits.length!==10?'Enter a 10-digit mobile number.':''),
  bad(em,em.value&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value)?'Enter a valid email address.':''),
  bad(t,!t.value?'Select a project type.':'')].every(Boolean);
 if(!ok){F.querySelector('[aria-invalid=true]').focus();note.textContent='';return}
 const msg=`Hello Design Lab, I would like to book a consultation.\n\nName: ${n.value.trim()}\nPhone: ${digits}\nEmail: ${em.value||'-'}\nProject type: ${t.value}\nBudget: ${$('#b').value}\nPreferred consultation: ${$('#m').value}\nAbout the project: ${$('#d').value.trim()||'-'}`;
 if(F.via.value==='wa'){const url='https://wa.me/919833959103?text='+encodeURIComponent(msg),w=open(url,'_blank');
  note.textContent='WhatsApp should now open with your message. Press send there to reach us. Nothing is stored by this website.';
  if(!w){note.textContent='Your browser blocked the new tab. ';const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent='Open WhatsApp with your message';note.append(a,'. Nothing is stored by this website.')}}
 else{location.href='mailto:tusharraorane@gmail.com?cc=sonali.dlab@gmail.com&subject='+encodeURIComponent('Consultation inquiry — '+t.value)+'&body='+encodeURIComponent(msg);note.textContent='Your email app should now open with your message. Press send there to reach us. Nothing is stored by this website.'}});


