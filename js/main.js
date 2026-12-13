/* Design Lab — project data, portfolio, viewer, navigation and contact form. */
const P={
 'living-room':{t:'Living room',l:'Residential · Premium',c:['residential','premium'],i:[
  ['residential/2.jpeg','Living room feature wall with marble-finish panel and display niche'],
  ['residential/6.jpeg','Living and dining area with marble-top table and L-shaped sofa'],
  ['residential/9.jpeg','Living room with L-shaped sofa and patterned wallpaper wall'],
  ['residential/lv2.jpeg','Living room full showcase'],
  ['residential/lv3.jpeg','Living room corner showcase'],
  ['residential/lv7.jpeg','Living room corner table']],
  o:'Living areas planned around one clear focal wall, with comfortable seating and a dining zone that sits easily alongside.',
  d:'Marble-finish backdrops, fluted timber and backlit display niches are combined with soft cove lighting, layered curtains and a quiet neutral palette.'},
 foyer:{t:'Entrance foyer',l:'Residential · Premium',c:['residential','premium'],i:[
  ['residential/3.jpeg','Entrance foyer with backlit stone panel, timber slats and planters'],
  ['residential/11.jpeg','Foyer with stone-finish feature wall and a display niche'],
  ['residential/fw2.jpeg','Corner showcase']],
  o:'A home entrance that works as a first impression, with a stone-finish feature panel, timber slats and planters leading the eye inward.',
  d:'Warm indirect lighting, natural stone patterns and fluted timber create a calm threshold, with a display niche as the focal point.'},
 entrance:{t:'Entrance lobby and doors',l:'Residential',c:['residential'],i:[
  ['residential/4.jpeg','Apartment entrance lobby with stone panelling and timber slats'],
  ['residential/7.jpeg','Entrance lobby with shoe storage and glass-panel door'],
  ['residential/5.jpeg','Entrance door with a name plaque and planters']],
  o:'Entrance lobbies and door areas designed to be welcoming and practical, with storage close to the door.',
  d:'Polished tile flooring with border inlays, concealed lighting, slatted wall panels and a customised name plaque give each entrance its own identity.'},
 bedrooms:{t:'Bedrooms',l:'Residential',c:['residential'],i:[
  ['residential/1.jpeg','Master bedroom with green upholstered headboard and floral bedding'],
  ['residential/12.jpeg','Bedroom with timber bed, blue curtains and wall panelling'],
  ['residential/8.jpeg','Children\u2019s bedroom with scalloped upholstered headboard'],
  ['residential/bed4.jpeg','Bed with blue headboard'],
  ['residential/bed9.jpeg','Comfort cozy corner'],
  ['residential/bed14.jpeg','Bed showcase'],
  ['residential/bed15.jpeg','Bed Showcase']],
  o:'Bedrooms planned for rest first, with comfortable beds, good curtains and lighting that can be dialled down at night.',
  d:'Soft upholstered headboards, timber bed bases with concealed lighting, panelled walls and a considered colour per room, from restful green to a playful kids\u2019 room.'},
 kitchen:{t:'Kitchens',l:'Residential',c:['residential'],i:[
  ['residential/13.jpeg','Kitchen with glass sliding door and built-in hob'],
  ['residential/14.jpeg','Parallel kitchen with white marble flooring and linear lighting'],
  ['residential/kit.jpeg','Kitchen Showcase']],
  o:'Kitchens laid out for an easy working triangle, with generous counters and closed storage.',
  d:'Glossy cabinet fronts, fluted glass shutters, marble-pattern flooring and strip lighting under the overhead units keep the room bright and easy to clean.'},
 bathroom:{t:'Bathroom',l:'Residential',c:['residential'],i:[
  ['residential/10.jpeg','Bathroom with marble-finish walls and a black vessel basin']],
  o:'A bathroom finished in light marble-pattern surfaces, with a clean wall-hung layout.',
  d:'A black vessel basin against slatted vanity panels adds contrast, while recessed linear lighting and a mirrored cabinet keep the space bright.'},
 office:{t:'Open-plan office',l:'Commercial',c:['commercial'],i:[
  ['commercial/1.jpeg','Open-plan office with red and blue workstation partitions and a wall graphic'],
  ['commercial/2.jpeg','Long row of workstations under linear ceiling lights'],
  ['commercial/3.jpeg','Office aisle with workstations and exposed services ceiling']],
  o:'A large open-plan workplace with long rows of workstations, clear circulation and meeting areas along the glazed edge.',
  d:'Colour-coded partitions, textured carpet tiles, linear light fittings and a painted services ceiling give the floor a clear structure without closing it in.'},
 cabin:{t:'Office workstations',l:'Commercial',c:['commercial'],i:[
  ['commercial/4.jpeg','Office desk under fluted glass document cabinets'],
  ['commercial/5.jpeg','Workstations with timber slat partition and glass storage']],
  o:'A compact office with workstations and concealed document storage built into the wall.',
  d:'Light timber laminates, fluted glass shutters in slim black frames and textured carpet tiles keep the workspace organised and calm.'},
 cafeteria:{t:'Cafeteria interior',l:'Commercial',c:['commercial'],i:[
  ['commercial/6.jpeg','Cafeteria with orange chairs, chevron floor and pendant lights'],
  ['commercial/7.jpeg','Cafeteria seen through a black-framed glass partition'],
  ['commercial/9.jpeg','Cafeteria tables and seating with black pendant lights']],
  o:'A cafeteria with fixed table seating and a glazed partition to the adjoining space.',
  d:'A black-and-white chevron floor, orange seating and black pendants set the mood, while coloured ceiling baffles and glass partitions add rhythm without crowding the room.'},
 meeting:{t:'Meeting room',l:'Commercial',c:['commercial'],i:[
  ['commercial/8.jpeg','Meeting room with frosted glass-top table and panelled wall']],
  o:'A small meeting room for client discussions, with a framed certificate wall and storage.',
  d:'Panelled walls, linear lighting, a timber floor and a frosted glass-top table make a formal but warm setting.'}};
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
