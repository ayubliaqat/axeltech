<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>AxelTech AI Website Design Studio</title>
<meta name="claude:search" content="A website design studio for AxelTech visitors. Enter business details, pick one of 16 website types, a style and colors, then explore a sample homepage concept on desktop, tablet or mobile. Concepts are built from prepared templates, not live AI.">
<style>
:root{box-sizing:border-box;--n:#1F2C3C;--s:#455A65;--o:#C26445;--a:#F2B544;--w:#FFFFFF;--bg:#fff;--fg:#1F2C3C;--mu:#455A65;--ln:color-mix(in srgb,#455A65 24%,transparent);--soft:color-mix(in srgb,#455A65 7%,transparent);padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);color-scheme:light}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#1F2C3C;--fg:#fff;--mu:#fff;--ln:#455A65;--soft:color-mix(in srgb,#455A65 35%,transparent);color-scheme:dark}}
:root[data-theme=dark]{--bg:#1F2C3C;--fg:#fff;--mu:#fff;--ln:#455A65;--soft:color-mix(in srgb,#455A65 35%,transparent);color-scheme:dark}
*,*:before,*:after{box-sizing:inherit}html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;background:var(--bg);color:var(--fg);font:14px/1.5 system-ui,-apple-system,Segoe UI,sans-serif}
.wrap{max-width:1440px;margin:auto;padding:32px 24px}
header small{color:var(--o);font-weight:700;letter-spacing:.14em}h1{font-size:clamp(28px,4vw,44px);line-height:1.1;margin:8px 0}header p{color:var(--mu);max-width:62ch;margin:0 0 24px}
header small:before{content:"✦ ";color:var(--a)}
.studio{display:grid;grid-template-columns:380px minmax(0,1fr);gap:24px;align-items:start}
.panel,.work{border:1px solid var(--ln);border-radius:12px}.panel{padding:20px}
.tabs,.seg{display:flex;gap:4px;background:var(--soft);padding:4px;border-radius:8px}
button,input,select,textarea{font:inherit;color:inherit;border-radius:6px;border:1px solid var(--ln);background:var(--bg)}
button{cursor:pointer;padding:8px 12px;min-height:38px}:focus-visible{outline:2px solid var(--o);outline-offset:2px}
.tabs button,.seg button{flex:1;border:0;background:none}[aria-pressed=true]{background:var(--n)!important;color:#fff!important}
label{display:block;font-weight:600;margin-top:14px}input,select,textarea{width:100%;min-height:40px;padding:8px 10px;margin-top:4px;font-weight:400}textarea{resize:vertical}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.cat{display:grid;grid-template-columns:24px 1fr;gap:0 8px;text-align:left;align-content:start;padding:10px;font-weight:600}.cat small{grid-column:2;font-weight:400;color:var(--mu);font-size:12px;line-height:1.35}.cat[aria-pressed=true] small{color:#fff}
.colors{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.colors input{padding:3px}
.bar{display:flex;height:12px;border-radius:4px;overflow:hidden;margin-top:8px;border:1px solid var(--ln)}.bar i{flex:1}
.sw{display:flex;padding:0;overflow:hidden;height:30px}.sw i{flex:1}
.primary{background:var(--o);border-color:var(--o);color:#fff;font-weight:700}
.full{width:100%;margin-top:16px}
.work{overflow:hidden}.tools{display:flex;flex-wrap:wrap;gap:8px;padding:12px;border-bottom:1px solid var(--ln);align-items:center}.tools .seg{margin-right:auto}.tools select{width:auto;margin:0}
.stage{position:relative;height:760px;background:var(--soft);overflow:hidden}
iframe{position:absolute;top:16px;border:1px solid var(--ln);background:#fff;transform-origin:top left;border-radius:8px}
.load{position:absolute;inset:0;background:var(--bg);display:grid;place-content:center;z-index:2;gap:10px;padding:24px}.load[hidden]{display:none}
.load progress{width:100%;accent-color:var(--o)}.load li{list-style:none;opacity:.4}.load li.on{opacity:1;font-weight:600}.load li.done{opacity:1}.load li.done:after{content:" ✓";color:var(--o)}
.note{font-size:12px;color:var(--mu);margin:0;padding:10px 12px;border-top:1px solid var(--ln)}
.build{margin-top:24px;padding:28px;background:var(--n);color:#fff;border-radius:12px;border-top:4px solid var(--a)}.build h2{margin:0 0 4px}.build textarea{color:#1F2C3C;background:#fff}
@media(max-width:900px){.studio{grid-template-columns:minmax(0,1fr)}.stage{height:620px}}
@media(max-width:480px){.wrap{padding:20px 12px}}
</style>
</head>
<body>
<main class="wrap">
<header><small>AI POWERED DESIGN STUDIO</small><h1>Your Vision. Designed by AI.</h1><p>Tell us about your business, choose your preferred design direction, and let AI create a website concept tailored to your vision.</p></header>
<div class="studio">
<section class="panel" aria-label="Your preferences">
<div class="tabs" id="tabs"></div>
<div data-step="0">
<label>Business name<input id="name" placeholder="Northfield & Co." maxlength="40"></label>
<label>Industry<input id="industry" placeholder="Interior design"></label>
<label>Business description<textarea id="desc" rows="3" placeholder="What you do and what makes you different"></textarea></label>
<label>Target audience<input id="aud" placeholder="Homeowners in the city"></label>
<label>Website purpose<select id="purpose"><option value="">Best fit for the category</option><option value="Send an enquiry">Win enquiries</option><option value="Shop now">Sell online</option><option value="Book now">Take bookings</option><option value="View our work">Showcase work</option><option value="Start reading">Publish content</option></select></label>
<button class="primary full" data-go="1">Choose website type</button></div>
<div data-step="1" hidden><div class="grid" id="cats"></div><button class="primary full" data-go="2">Choose design</button></div>
<div data-step="2" hidden>
<label for="style">Design style</label><select id="style"></select>
<label>Color palettes</label><div class="grid" id="pals"></div>
<div class="colors"><label>Primary<input type="color" id="c0" value="#1F2C3C"></label><label>Secondary<input type="color" id="c1" value="#455A65"></label><label>Accent<input type="color" id="c2" value="#C26445"></label></div>
<div class="bar" id="bar"><i></i><i></i><i></i></div>
<label>Additional instructions (optional)<textarea id="extra" rows="3" placeholder="Anything else our designers should know"></textarea></label>
<button class="primary full" id="gen">Generate homepage</button></div>
</section>
<section class="work" aria-label="Website preview">
<div class="tools"><div class="seg" id="devs"></div><button id="alt">Try another direction</button><button id="regen">Regenerate</button></div>
<div class="stage" id="stage"><iframe id="frame" title="Generated homepage concept" sandbox="allow-same-origin"></iframe><div class="load" id="load" hidden aria-live="polite"><progress id="prog" max="5"></progress><ul id="steps"></ul></div></div>
<p class="note">Demonstration: concepts are assembled from prepared category templates using your inputs. No live AI model is connected, and the preview is a visual concept, not a working website. Additional instructions go into your brief and do not change the preview.</p>
</section>
</div>
<section class="build"><h2>Love This Design? Let’s Build It.</h2><p>Prepare a brief of this concept to send to AxelTech with your development request.</p><button class="primary" id="req">Request development help</button><div id="brief" hidden><label>Your contact email<input id="mail" type="email" style="color:#1F2C3C;background:#fff"></label><label>Your design brief<textarea id="out" rows="8" readonly></textarea></label><button class="primary full" id="copy">Copy brief</button><p id="msg" role="status">Nothing has been sent yet. Copy the brief and send it to AxelTech.</p></div></section>
</main>
<script>
const $=id=>document.getElementById(id);
// name|icon|description|headline|button|art|sections  (section = kind:Title:items)
const C=`Business|💼|Services and trust|Work that moves your business forward|Talk to us|city|about:About us;cards:Services:Consulting,Delivery,Support;cards:Why choose us:Clear pricing,One point of contact,Reliable timelines;quotes:Client feedback;cta:Let’s discuss your goals
Corporate|🏛|Company and investors|Built for scale, accountable by design|Our company|city|stats:At a glance;cards:Business divisions:Advisory,Operations,Technology;about:Leadership and governance;posts:Newsroom:Annual report,Sustainability update,New regional office;cta:Partner with us
E-commerce|🛍|Online store|The new season is here|Shop now|shop|cards:Shop by category:New in,Essentials,Gifts;shop:Best sellers:Everyday Tote,Stoneware Set,Linen Throw,Desk Lamp;cta:Bundle two and save 15%;quotes:Customer reviews;news:Get early access
Portfolio|🎨|Showcase your work|Selected work, made with intent|View work|frames|work:Featured projects:Identity system,Product launch,Editorial series,Spatial concept;cards:Skills:Direction,Design,Production;about:About me;quotes:Kind words;cta:Have a project in mind?
Agency|🚀|Creative services|Ideas with the nerve to be noticed|Start a project|frames|cards:What we do:Strategy,Brand,Digital;work:Selected projects:Retail rebrand,Campaign film,Mobile launch,Event identity;cards:Expertise:Research,Content,Growth;steps:How we work:Discover,Define,Create,Launch;quotes:From our clients;cta:Tell us your brief
SaaS|☁|Software product|One clear view of all your work|Start free trial|dash|cards:Benefits:Save hours,See progress,Stay aligned;cards:Features:Automation,Live reports,Permissions;dash:Product preview;logos:Integrations:Calendar,Chat,Storage,Payments;price:Pricing:Starter,Team,Business;faq:Questions:Can I cancel anytime?,Is my data secure?,Can I import data?;cta:Try it with your team
Landing Page|🎯|One offer, one action|Everything you need to get started|Claim your spot|dash|cards:What you get:A clear plan,Guided setup,Ongoing help;steps:How it works:Sign up,Set up,See results;quotes:Early feedback;faq:Before you join:What does it include?,How long does it take?,Who is it for?;cta:Ready when you are
Restaurant|🍽|Menu and reservations|A table worth lingering at|Reserve a table|plate|menu:Menu highlights:Seasonal soup,Charred greens,Slow-roast lamb,Citrus tart;work:Signature dishes:Fire-grilled fish,House flatbread;about:Our story;work:Gallery:The dining room,The kitchen,The terrace,The bar;form:Reserve a table:Date,Time,Guests;contact:Find us
Real Estate|🏠|Property listings|Find the place that feels like yours|Search homes|city|form:Search properties:Location,Property type,Budget;shop:Featured properties:Garden villa,City apartment,Corner townhouse,Lake house;cards:Browse by type:Homes,Apartments,Commercial;cards:Why choose us:Local knowledge,Verified listings,Guided viewings;team:Our agents;quotes:Client stories;cta:List or find your property
Healthcare|➕|Clinics and care|Care that takes time to listen|Book appointment|care|cards:Medical services:Primary care,Diagnostics,Physiotherapy;team:Doctors and specialists;cards:Facilities:On-site lab,Imaging suite,Accessible rooms;quotes:Patient experiences;form:Book an appointment:Department,Date,Phone;contact:Visit the clinic
Education|🎓|Schools and courses|Learn something that changes what’s next|Explore courses|frames|stats:Learning with us;cards:Programs:Foundation,Professional,Short courses;team:Meet your teachers;steps:Admissions:Apply,Interview,Enrol;quotes:Student voices;cta:Applications are open
Blog / Magazine|📰|Stories and articles|Ideas worth a slower read|Read the latest|frames|posts:Latest stories:The craft of small teams,A city on foot,Designing for calm;posts:Editor’s picks:Notes on focus,Made to be repaired,The weekend list;logos:Topics:Culture,Design,Work,Travel;news:The weekly letter
Personal|👤|Your story online|Hello, here’s what I care about|Get in touch|person|about:My story;cards:What I do:Writing,Speaking,Mentoring;steps:Journey:Learning,Building,Sharing;posts:Recent notes:On starting out,Books I return to,A year in review;cta:Say hello
Booking / Appointment|📅|Scheduling services|Your time, booked in a minute|Book now|care|cards:Choose a service:Consultation,Standard session,Extended session;form:Pick a time:Service,Date,Time;steps:How booking works:Choose,Confirm,Arrive;team:Our specialists;faq:Booking questions:Can I reschedule?,When should I arrive?,How do I cancel?;contact:Where to find us
Travel / Tourism|✈|Tours and destinations|Go further than the postcard|Plan your trip|hills|form:Find a trip:Destination,Month,Travellers;shop:Popular journeys:Mountain trail,Coastal escape,Old city walk,Desert camp;cards:Travel your way:Adventure,Family,Culture;steps:Sample itinerary:Arrive,Explore,Unwind;quotes:Traveller notes;news:New departures by email
Construction|🏗|Builders and contractors|Built right, from ground to roof|Request a quote|city|stats:Our approach;cards:Services:New builds,Renovation,Project management;work:Recent projects:Office block,Family home,Warehouse,School wing;steps:Our process:Survey,Plan,Build,Handover;cards:Safety and quality:Site checks,Trained crews,Written warranty;cta:Get a site assessment`.split('\n').map(l=>l.split('|'));
// style: display font, radius, weight, layout, dark
const S={Minimal:['Inter',2,500,0,0],Modern:['Manrope',14,800,1,0],Luxury:['Cormorant Garamond',0,600,2,1],Corporate:['IBM Plex Sans',5,700,1,0],Creative:['Syne',24,800,3,0],Elegant:['Playfair Display',3,500,2,0],Bold:['Archivo Black',0,400,3,1],Editorial:['Newsreader',0,600,0,0]};
const P=[['#1F2C3C','#455A65','#C26445'],['#1F2C3C','#C26445','#F2B544'],['#455A65','#1F2C3C','#F2B544'],['#C26445','#455A65','#F2B544']];
let cat=0,dev=1200,shift=0,timer;
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ink=h=>{const[r,g,b]=[1,3,5].map(i=>{let v=parseInt(h.substr(i,2),16)/255;return v<=.04?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b>.2?'#111111':'#ffffff'};
function art(k,i=0){const R=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="var(--${f})"/>`,O=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--${f})"/>`;
let g={city:R(50,120,80,180,'p')+R(150,60,100,240,'q')+R(270,150,80,150,'c')+[0,1,2,3,4].map(n=>R(170,90+n*38,60,12,'w')).join(''),
shop:R(120,100,160,170,'p',14)+'<path d="M160 100a40 45 0 0 1 80 0" fill="none" stroke="var(--q)" stroke-width="12"/>'+O(285,230,42,'c'),
frames:R(40,50,190,150,'p')+R(180,110,180,150,'c')+O(120,230,45,'q'),
dash:R(40,50,320,200,'w',10)+R(40,50,70,200,'p',10)+[60,110,85,140,120].map((h,n)=>R(135+n*42,230-h,25,h,n==3?'c':'q')).join(''),
plate:O(200,150,120,'w')+O(200,150,88,'q')+O(175,140,38,'c')+O(230,170,30,'p'),
care:O(200,150,115,'w')+R(175,75,50,150,'c',8)+R(125,125,150,50,'c',8),
person:O(200,120,58,'p')+R(100,190,200,130,'q',90)+O(310,70,30,'c'),
hills:O(290,80,38,'c')+'<path d="M0 300L130 100 230 300Z" fill="var(--q)"/><path d="M100 300L270 130 400 300Z" fill="var(--p)"/>'}[k];
return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="background:color-mix(in srgb,var(--${['q','c','p'][i%3]}) 22%,#fff)">${g}</svg>`}
function page(){const c=C[cat],st=$('style').value,[font,r,wt,lay,dk]=S[st],L=(lay+shift)%4,[p,q,a]=[0,1,2].map(i=>$('c'+i).value),n=esc($('name').value||'Northfield & Co.'),ind=esc($('industry').value),aud=esc($('aud').value),d=esc($('desc').value)||(ind?`Thoughtful ${ind.toLowerCase()} services, shaped around what you need.`:'A focused team, a clear process and work we’re proud to put our name to.'),btn=$('purpose').value||c[4],k=c[5];
const B=t=>`<a class="b">${t}</a>`,secs=c[6].split(';').map((s,i)=>{const[t,h,l='']=s.split(':'),I=l?l.split(','):[],g=(f,m=3)=>`<div class="g g${m}">${I.map(f).join('')}</div>`;let x='';
if(t=='cards')x=g(v=>`<div class="box"><i></i><h3>${v}</h3><p>Shaped around your goals, with clear next steps from the first conversation.</p></div>`);
if(t=='shop')x=g((v,j)=>`<div>${art(k,j)}<h3>${v}</h3><p>${cat==2?'$'+(38+j*16):'View details'}</p></div>`,4);
if(t=='work'||t=='posts')x=g((v,j)=>`<div>${art(k,i+j)}<h3>${v}</h3><p>${t=='posts'?'5 minute read':'Sample entry'}</p></div>`,t=='posts'?3:2);
if(t=='about')x=`<div class="g g2">${art(k,i)}<div><p>${d}</p><p>${aud?'Made for '+aud+'.':'Made for people who value care and clarity.'}</p>${B('More about '+n)}</div></div>`;
if(t=='quotes')x=`<div class="g g2">${['They understood what we needed and explained every step.','Thoughtful, prompt and a pleasure to work with.'].map(v=>`<div class="box"><h3>“${v}”</h3><p>Sample testimonial</p></div>`).join('')}</div>`;
if(t=='team')x=`<div class="g g3">${[0,1,2].map(j=>`<div>${art('person',j)}<h3>Team member ${j+1}</h3><p>Name and specialty</p></div>`).join('')}</div>`;
if(t=='stats')x=`<div class="g g3">${['Clear scope|agreed up front','One team|start to finish','Open updates|at each stage'].map(v=>{const[m,o]=v.split('|');return`<div class="box"><h2>${m}</h2><p>${o}</p></div>`}).join('')}</div>`;
if(t=='steps')x=g((v,j)=>`<div class="box"><h2>${j+1}</h2><h3>${v}</h3></div>`,I.length);
if(t=='menu')x=g((v,j)=>`<div class="row"><h3>${v}</h3><b>$${9+j*5}</b></div>`,2);
if(t=='form')x=`<div class="box g g4">${I.map(v=>`<div class="field">${v}</div>`).join('')}${B(btn)}</div>`;
if(t=='price')x=g((v,j)=>`<div class="box"><h3>${v}</h3><h2>$${[12,29,59][j]}<small>/mo</small></h2><p>Sample plan and features</p>${B('Choose '+v)}</div>`);
if(t=='faq')x=I.map(v=>`<details><summary>${v}</summary><p>Your answer goes here.</p></details>`).join('');
if(t=='logos')x=g(v=>`<div class="field">${v}</div>`,4);
if(t=='dash')x=`<div class="wide">${art('dash')}</div>`;
if(t=='contact')x=`<div class="g g2"><div><p>Your street address</p><p>Opening hours</p><p>Phone and email</p>${B(btn)}</div>${art('city',1)}</div>`;
if(t=='cta'||t=='news')return`<section class="band" id="s${i}"><h2>${h}</h2>${t=='news'?'<div class="field">Your email address</div>':''}${B(t=='news'?'Subscribe':btn)}</section>`;
return`<section id="s${i}"${i%2?' class="tint"':''}><h2>${h}</h2>${x}</section>`}).join('');
const extraTop=cat==2?'<div class="promo">Free delivery on your first order</div>':'';
return`<!doctype html><meta name="viewport" content="width=device-width"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${font.replace(/ /g,'+')}&display=swap"><style>
:root{--p:${p};--q:${q};--c:${a};--w:#fff;--bg:${dk?'color-mix(in srgb,'+p+' 25%,#101418)':'#fff'};--fg:${dk?'#fff':'#1c222b'}}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 system-ui,sans-serif}
h1,h2,h3{font-family:'${font}',Georgia,sans-serif;font-weight:${wt};line-height:1.15;margin:0 0 12px}h1{font-size:clamp(36px,6vw,${st=='Bold'?84:68}px)}h2{font-size:clamp(26px,3.5vw,40px);margin-bottom:28px}h3{font-size:20px;margin-top:14px}p{opacity:.8;margin:0 0 16px}
nav,section,footer,.hero{padding:64px max(24px,calc(50% - 540px))}nav{display:flex;justify-content:space-between;align-items:center;gap:20px;padding-top:18px;padding-bottom:18px}nav span{display:flex;gap:24px}.promo{background:var(--c);color:${ink(a)};text-align:center;padding:6px}
.b{display:inline-block;background:var(--c);color:${ink(a)};padding:11px 22px;border-radius:${r}px;font-weight:600}
.hero{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}.hero svg{aspect-ratio:4/3}
.h1{grid-template-columns:1fr;text-align:center;justify-items:center}.h1 svg{aspect-ratio:21/9}.h2{background:var(--p);color:${ink(p)}}.h3{background:var(--q);color:${ink(q)}}.h3 svg{order:-1;border-radius:50% 50% ${r}px ${r}px;aspect-ratio:1}
svg{display:block;width:100%;aspect-ratio:4/3;border-radius:${r}px}.g{display:grid;gap:24px;align-items:stretch}.g2{grid-template-columns:repeat(2,1fr)}.g3{grid-template-columns:repeat(3,1fr)}.g4,.g5{grid-template-columns:repeat(4,1fr)}
.tint{background:color-mix(in srgb,var(--q) 9%,var(--bg))}.box{border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);border-radius:${r}px;padding:24px}.box i{display:block;width:32px;height:4px;background:var(--c)}
.field{border:1px solid #8888;border-radius:${r}px;padding:11px 14px}.row{display:flex;justify-content:space-between;border-bottom:1px solid #8886}.wide svg{aspect-ratio:2/1}details{border-bottom:1px solid #8886;padding:16px 0}
.band{background:var(--p);color:${ink(p)};text-align:center}.band .field{max-width:360px;margin:0 auto 12px}footer{border-top:4px solid var(--c);display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px}
@media(max-width:800px){.g3,.g4,.g5{grid-template-columns:repeat(2,1fr)}.hero,.g2{grid-template-columns:1fr}nav span{display:none}}@media(max-width:500px){.g3,.g4,.g5{grid-template-columns:1fr}section,.hero{padding-top:40px;padding-bottom:40px}}</style>
${extraTop}<nav><h3 style="margin:0">${n}</h3><span>${c[6].split(';').slice(0,3).map(s=>s.split(':')[1]).map(v=>`<div>${v}</div>`).join('')}</span>${B(btn)}</nav>
<div class="hero h${L}"><div><h1>${c[3]}</h1><p>${d}</p>${B(btn)}</div>${art(k)}</div>${secs}<footer><b>${n}</b><span>${ind||c[0]}</span><span>Privacy and terms</span></footer>`}
function fit(){const f=$('frame'),s=$('stage'),k=Math.min(1,(s.clientWidth-32)/dev),h=s.clientHeight-32;f.style.width=dev+'px';f.style.height=h/k+'px';f.style.transform=`scale(${k})`;f.style.left=(s.clientWidth-dev*k)/2+'px'}
const render=()=>{$('frame').srcdoc=page();$('bar').querySelectorAll('i').forEach((e,i)=>e.style.background=$('c'+i).value)};
function generate(){clearInterval(timer);const L=$('load'),li=[...$('steps').children];let i=0;L.hidden=false;const tick=()=>{$('prog').value=i;li.forEach((e,j)=>e.className=j<i?'done':j==i?'on':'');if(i++==5){clearInterval(timer);render();L.hidden=true}};tick();timer=setInterval(tick,450)}
const step=n=>{document.querySelectorAll('[data-step]').forEach(e=>e.hidden=e.dataset.step!=n);[...$('tabs').children].forEach((b,i)=>b.setAttribute('aria-pressed',i==n))};
const press=(box,i)=>[...box.children].forEach((b,j)=>b.setAttribute('aria-pressed',i==j));
const add=(box,html,fn,cls='')=>{const b=document.createElement('button');b.type='button';b.className=cls;b.innerHTML=html;b.onclick=fn;$(box).append(b)};
['Business','Website type','Design'].forEach((t,i)=>add('tabs',t,()=>step(i)));
C.forEach((c,i)=>add('cats',`<span aria-hidden="true">${c[1]}</span>${c[0]}<small>${c[2]}</small>`,()=>{cat=i;shift=0;press($('cats'),i);render()},'cat'));
[['Desktop',1200],['Tablet',768],['Mobile',390]].forEach(([t,w],i)=>add('devs',t,()=>{dev=w;press($('devs'),i);fit()}));
P.forEach((p,i)=>add('pals',p.map(x=>`<i style="background:${x}"></i>`).join(''),()=>{p.forEach((x,j)=>$('c'+j).value=x);render()},'sw'));
[...$('pals').children].forEach((b,i)=>b.setAttribute('aria-label',['Navy, slate, orange','Navy, orange, amber','Slate, navy, amber','Orange, slate, amber'][i]));
Object.keys(S).forEach(s=>$('style').add(new Option(s,s,s=='Modern',s=='Modern')));
['Understanding business requirements','Selecting the website structure','Creating the visual direction','Building homepage sections','Preparing the final preview'].forEach(t=>$('steps').insertAdjacentHTML('beforeend',`<li>${t}</li>`));
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>step(+b.dataset.go));
$('gen').onclick=$('regen').onclick=()=>{generate();$('stage').scrollIntoView({block:'nearest',behavior:'smooth'})};
$('alt').onclick=()=>{const s=$('style');s.selectedIndex=(s.selectedIndex+1)%s.length;shift++;generate()};
['style','c0','c1','c2'].forEach(i=>$(i).onchange=render);
function brief(){$('out').value=['AxelTech website request','Email: '+$('mail').value,...[['Business','name'],['Industry','industry'],['Description','desc'],['Audience','aud'],['Style','style'],['Instructions','extra']].map(([t,i])=>t+': '+$(i).value),'Website type: '+C[cat][0],'Button goal: '+($('purpose').value||C[cat][4]),'Colors: '+[0,1,2].map(i=>$('c'+i).value).join(', '),'Layout variation: '+shift].join('\n')}
$('req').onclick=()=>{brief();$('brief').hidden=false};$('mail').oninput=brief;
$('copy').onclick=async()=>{brief();try{await navigator.clipboard.writeText($('out').value);$('msg').textContent='Brief copied. Send it to AxelTech to start the conversation.'}catch(e){$('out').select();$('msg').textContent='Copying is blocked here. The brief is selected, so copy it manually.'}};
step(0);press($('cats'),0);press($('devs'),0);new ResizeObserver(fit).observe($('stage'));render();
</script>
</body>
</html>