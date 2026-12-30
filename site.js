(()=>{
'use strict'
const d=window.STAFF, routes=window.ROUTES, root=document.getElementById('site'), style=document.body.dataset.style, C=style==='C',D=style==='D',F=style==='F'
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q)), E=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const slugList=new Set(routes.map(r=>r[0])), people=d.people
const link=(s,t,c='')=>`<a class="${c}" href="#${s}">${t}</a>`
const action=(s,t)=>link(s,t+' <span aria-hidden="true">↗</span>','cta')
const art=(n)=>`<i class="sketch" aria-hidden="true" style="background-position:${n%3*50}% ${n>=3?100:0}%"></i>`
const person=who=>people.find(p=>p.first.toLowerCase()===who.toLowerCase())||people[0]
function face(p){return `<span class="portrait" aria-hidden="true" style="background-position:${p.art%5*25}% ${Math.floor(p.art/5)*25}%">${C?p.name.split(' ').map(s=>s[0]).join(''):F?art(p.art===2?1:[2,3,5,0][p.art%4]):''}</span>`}
const title=(h,lead='',p=people[0],c='')=>`<div class="titleBlock ${c}"><div><h1>${h}</h1>${lead?`<p>${lead}</p>`:''}</div>${C?'':face(p)}</div>`
const head=(h,p='')=>`<div class="sHead"><h2>${h}</h2>${p?`<p>${p}</p>`:''}</div>`
const wrap=(s,c='')=>`<section class="unit ${c}"><div class="inside">${s}</div></section>`
const series=(rows,fn)=>rows.map(fn).join('')
let current='',timer,jobIndex=1,scene=0,selection,skip=false,frame=0
const header=()=>`<header class="top">${link('home','Staff','brand')}<nav class="quick" aria-label="Primary">${C?link('work','Examples')+link('staff','AI team')+link('pricing','Pricing'):D?link('multiplayer','How it works')+link('work','Examples')+link('pricing','Pricing'):link('staff','Team')+link('work','Work')+link('pricing','Pricing')}</nav>${C?link('multiplayer','How it works ↗','desktop'):''}<details class="menu"><summary aria-label="All pages"><i></i><i></i></summary><nav aria-label="All pages">${series(routes.filter(x=>['Staff','Policies'].includes(x[2])||['catalog','start','multiplayer','pricing','limits'].includes(x[0])),r=>link(r[0],E(r[1])))}</nav></details></header>`
const footer=()=>`<footer class="foot"><div class="inside"><div class="outro"><h2>Try Staff on one real job.</h2>${action('start','Email Emma')}</div><div class="directory">${link('home','Staff','brand')}<nav>${link('work','The work')+link('staff','The staff')+link('meetings','Meetings')+link('blog','Blog')}</nav><nav>${link('catalog','All templates')+link('pricing','Pricing')+link('limits','Limits')+link('start','How to start')}</nav><nav>${link('terms','Terms')+link('privacy','Privacy')+link('dpa','Data agreement')}<a href="mailto:hi@staff.host">hi@staff.host ↗</a></nav></div><div class="source">${link('home','Back to home')}<a href="https://www.erp.ai/" target="_blank" rel="noopener">ERP•AI ↗</a></div></div></footer>`
const choiceLabels=['making a board deck','writing a proposal','reviewing a lease','checking margins','analyzing a sheet','chasing invoices','comparing quotes','finding prospects','a new campaign','customer replies','market research','hiring','writing a policy','licences and filings','planning a launch','fixing a process','tracking a shipment','planning a trip','building an app','building a website','an IT setup','taking call notes','a specialist call','setting up a call','weekly reports']
function keyHero(){
return `<section class="hero key"><h1>I need help with</h1><div class="keycap"><span id="keylabel">${choiceLabels[jobIndex]}</span><i></i><select aria-label="Choose what you need help with" id="picker">${series(d.jobs,(j,i)=>`<option value="${i}" ${i===jobIndex?'selected':''}>${E(j.title)}</option>`)}</select></div><div class="shortcuts"><button data-job="6">Compare quotes</button><button data-job="14">Plan a launch</button><button data-job="2">Review a lease</button></div><p id="keyline">Email Emma from work. Her AI team sends the finished draft back to your inbox.</p>${link('job/'+jobIndex,'Open email draft ↗','cta keyAction')}</section>`
}
function teamHero(){
return `<section class="hero sunshine"><h1>One email. A whole AI team.</h1><p>Email Emma from your work address. She brings in the right AI colleagues and sends the work back.</p>${action('start','Email Emma')}<div class="lineup">${series(['Paul','Alice','Emma','Laura','Ethan'].map(person),p=>link(p.slug,`<span>${p.first} <i>· ${p.role}</i></span>`))}</div></section>`
}
const stories=[
 ['Launch a product','Launch request','Paul','Plan','Alice','Copy','Launch plan','job/14'],
 ['Compare suppliers','Three quotes','Laura','Prices','Daniel','Cost','Supplier pick','thread/procurement'],
 ['Present results','Quarterly data','Ethan','Data','Zoe','Slides','Board deck','job/0']
]
function mapArt(){
 const [topic,req,a,t,b,u,result,dest]=stories[scene]
 return `<div class="map"><div class="mapCell envelope lft">You · ${req}</div><div class="mapCell sam">${art(0)}<span><b>Sam</b>Your teammate</span></div>${link(people[0].slug,art(1)+'<span><b>Emma</b>AI assistant</span>','mapCell emma')}${link(person(a).slug,art(2)+`<span><b>${a}</b>${t}</span>`,'mapCell paul')}${link(person(b).slug,art(3)+`<span><b>${b}</b>${u}</span>`,'mapCell alice')}${link(dest,'Reply all · '+result,'mapCell envelope rgt')}<svg class="routes" aria-hidden="true" focusable="false"></svg></div><div class="mapBottom"><div>Example thread <span>/</span> ${link(dest,topic)}</div><button id="nextStory">Next example →</button></div>`
}
function watchMap(){
 const map=document.querySelector('#networkMap .map')
 if(!map)return
 let paths=map.querySelector('svg.routes')
 const ns='http://www.w3.org/2000/svg'
 function draw(){
  if(!map.isConnected)return
  const box=map.getBoundingClientRect()
  if(!box.width||!box.height)return
  const w=box.width,h=box.height, mobile=matchMedia('(max-width:650px)').matches
  const scale=mobile?1:Math.max(.68,Math.min(1.55,w/1310))
  const unit=mobile?7:9.5*scale
  const edge=(who,x,y,dx=0,dy=0)=>{
   const b=map.querySelector('.'+who).getBoundingClientRect()
   return [b.left-box.left+x*b.width+dx*scale,b.top-box.top+y*b.height+dy*scale]
  }
  const lines=[]
  // Anchor both the open tip and its tangent to the same curve endpoint.
  function connect(start,end,axis,shape=.46){
   const [a,b]=start,[x,y]=end
   const along=axis==='x',delta=along?x-a:y-b
   const dir=Math.sign(delta), bend=Math.abs(delta)*shape*dir
   const mid1=along?[a+bend,b]:[a,b+bend],mid2=along?[x-bend,y]:[x,y-bend]
   const len=Math.min(unit,Math.abs(delta)*.36)
   const wing=(side)=>along?[x-dir*len,y+side*len*.68]:[x+side*len*.68,y-dir*len]
   lines.push('M'+start+' C'+mid1+' '+mid2+' '+end+' M'+wing(-1)+' L'+end+' L'+wing(1))
  }
  if(!mobile){
   connect(edge('lft',1,.33,6),edge('sam .sketch',.21,.52,-6),'x')
   connect(edge('lft',1,.65,6),edge('emma .sketch',.085,.53,-8),'x')
   connect(edge('sam',1,.5,15),edge('rgt',0,.15,-10),'x',.54)
   connect(edge('emma .sketch',.91,.45,7),edge('paul .sketch',.12,.53,-5),'x')
   connect(edge('emma .sketch',.91,.59,7),edge('alice .sketch',.13,.52,-6),'x')
   connect(edge('paul',1,.52,13),edge('rgt',0,.48,-10),'x')
   connect(edge('alice',1,.50,13),edge('rgt',0,.82,-10),'x')
  }else{
   connect(edge('lft',.27,1,0,4),edge('sam .sketch',.5,.07,0,-5),'y')
   connect(edge('lft',.73,1,0,4),edge('emma .sketch',.5,.16,0,-4),'y')
   connect(edge('sam',.5,1,0,6),edge('rgt',.12,0,0,-6),'y')
   connect(edge('emma',.40,1,0,5),edge('paul .sketch',.5,.18,0,-5),'y')
   connect(edge('emma',.60,1,0,5),edge('alice .sketch',.5,.13,0,-5),'y')
   connect(edge('paul',.5,1,0,5),edge('rgt',.5,0,0,-6),'y')
   connect(edge('alice',.5,1,0,5),edge('rgt',.88,0,0,-6),'y')
  }
  paths.setAttribute('viewBox','0 0 '+w+' '+h)
  paths.setAttribute('stroke-width',mobile?1.9:2.55*scale)
  paths.replaceChildren(...lines.map(line=>{
    let p=document.createElementNS(ns,'path')
    p.setAttribute('d',line);return p
  }))
 }
 draw()
 if(typeof ResizeObserver!=='undefined'){
  mapObserver=new ResizeObserver(draw)
  mapObserver.observe(map)
  map.querySelectorAll('.mapCell').forEach(el=>mapObserver.observe(el))
 }
 if(document.fonts)document.fonts.ready.then(draw)
}
let mapObserver

function drawHero(){return `<section class="hero network"><h1>Keep your team<br>in the loop.</h1><p>Cc Emma on a work email. She brings in AI specialists, and everyone gets the work in one thread.</p>${action('start','Email Emma')}<div id="networkMap">${mapArt()}</div></section>`}
const tabs=(items,index,label,cb)=>`<nav aria-label="${label}" class="tabs">${series(items,(item,i)=>{const [s,t]=cb(item,i);return `<a href="#${s}" ${i===index?'aria-current="page"':''}>${E(t)}</a>`})}</nav>`
function multi(i=0,own=false){
 return wrap((own?title('Everyone works on the same thread.','Copy your colleagues and Emma on one email. Follow how the work moves between people and AI specialists.',people[16]):head('Everyone works on the same thread.','Your colleagues and Staff can work together in a single email conversation. Choose a department to see who contributes.'))+tabs(d.departments,i,'Departments',(x,j)=>['dept/'+j,x.name])+d.deptHTML[i]+d.features,'multi')
}
function templates(own=false){
 let group=''
 return wrap((own?title('Send a real job in one email.','Choose a task to see what to send and what comes back.',people[13]):head('Send a real job in one email.','Start with one of 25 editable requests. You can change every detail before you send.'))+`<div class="templates">${series(d.jobs,(j,i)=>{let g=j.group!==group;group=j.group;return(g?(i?'</div></section>':'')+'<section><h3>'+E(group)+'</h3><div>':'')+link('job/'+i,E(j.title)+' <span>↗</span>')})}</div></section></div>`,'jobs')
}
function job(i){
 let j=d.jobs[i]
 return wrap(link('catalog','← All 25 templates','backlink')+title(E(j.title),'Review the draft, then open it in your work email.',person(j.staff.split(' ')[0]))+`<div class="jobCols"><form id="draft"><label>To<select id="to"><option value="hi@staff.host">hi@staff.host · First request</option><option value="emma@staff.host">emma@staff.host · Existing member</option></select></label><label>Cc<input id="cc" autocomplete="off" placeholder="Add a colleague’s email, if needed"></label><label>Subject<input id="subject" value="${E(j.subject)}"></label><label>Request<textarea id="request" rows="4">Hi Emma,

${E(j.ask)}</textarea></label>${series(j.fields,(f,k)=>`<label>${E(f.replace(/:$/,''))}<input data-f="${E(f)}" autocomplete="off"></label>`)}<p class="note">${j.attachment?'Add the referenced files in your mail app. ':''}Check the people copied on the email before sending.</p><div class="sendOptions"><a class="cta draftOpen">Open email ↗</a><a class="gmail" target="_blank" rel="noopener">Gmail</a><a class="outlook" target="_blank" rel="noopener">Outlook</a></div></form><aside>${j.result}</aside></div>`,'jobPage')
}
function updateLinks(){
 const form=$('#draft');if(!form)return
 const to=$('#to').value,cc=$('#cc').value.trim(),subject=$('#subject').value,body=$('#request').value+'\n\n'+series($$('[data-f]'),el=>el.dataset.f+' '+el.value+'\n')
 const u=new URLSearchParams({subject,body})
 if(cc)u.set('cc',cc)
 $('.draftOpen').href='mailto:'+to+'?'+u.toString().replaceAll('+','%20')
 u.set('to',to);$('.outlook').href='https://outlook.office.com/mail/deeplink/compose?'+u
 u.set('su',subject);u.delete('subject');$('.gmail').href='https://mail.google.com/mail/?view=cm&fs=1&'+u
}
function threads(i=0,own=false){
 const th=d.examples[i]
 return wrap((own?title('See the actual replies they send back.','Ten sample threads, from the first question to the finished work.',person(d.threads[i].person.split(' ')[0])):head('From request to deliverable.','Open a conversation to see what the team sends back.'))+`<div class="mailbox"><nav aria-label="Ten example threads">${series(d.threads,(t,k)=>link('thread/'+t.id,face(person(t.person.split(' ')[0]))+`<span>${E(t.topic)}<small>${E(t.person)} · ${t.messages} messages</small></span>`,k===i?'chosen':''))}</nav><div class="threadView"><details class="mobThreads"><summary>Choose a thread</summary>${series(d.threads,(t,k)=>link('thread/'+t.id,E(t.topic),i===k?'chosen':''))}</details>${th.body}${link('thread/'+d.threads[(i+1)%10].id,'Next thread →','nextLink')}</div></div>${own?'':action('work','See all the work')}`,'workPane')
}
function replies(i=0,own=false){
 return wrap((own?title('How Emma handles real requests.','Four excerpts from Staff’s published tests.'):head('How Emma handles real requests.','Four excerpts from Staff’s published tests.'))+tabs(d.replies,i,'Replies',(x,j)=>['reply/'+j,x.name])+d.replies[i].body,'response')
}
function limits(own=false){return wrap((own?title('Clear boundaries built in.','What Staff never does.'):head('Clear boundaries built in.','What Staff never does.'))+d.limits,'limits')}

function team(own=false){
 return wrap((own?title('One email gets you 21 specialists.','Start with Emma or select a colleague to see an example request and the work that comes back.'):head('One email gets you 21 specialists.','Meet the people behind the reply. Every member of Staff is an AI colleague.'))+`<div class="roster">${series(people,(p,i)=>link(p.slug,face(p)+`<span><b>${p.name}</b><small>${p.role}</small></span><i>↗</i>`))}</div>${own?'':action('staff','Meet the team')}`,'team')
}
function asks(own=false){return wrap((own?title('Example requests by specialist.'):head('Example requests by specialist.'))+d.ask,'requests')}
function profile(p){
 const i=people.indexOf(p)
 return wrap(`<div class="breadcrumb">${link('staff','← All staff')}<span>${i+1} of 21</span></div><div class="bioHead">${face(p)}<div><h1>${p.name}</h1><strong>${p.title}</strong><p>${p.intro}</p>${action('start','Email Emma')}</div></div>${p.example}`,'profile')+wrap(p.skills,'skills')+wrap(p.reach+p.prevnext,'reach')
}
function meeting(own=false){
 return wrap((own?title('Bring specialists live into your calls.',E(d.meetingLead)):head('Bring specialists live into your calls.','Invite Emma to Meet, Zoom or Teams. Ask her a question during the meeting and get notes by email afterwards.'))+d.meeting+`<p class="notice">Meetings are recorded. Make sure everyone on the call knows before inviting Staff.</p>`+(own?d.meetingMore+'<a class="cta" href="mailto:emma@staff.host">Invite Emma ↗</a>':action('meetings','Explore meetings')),'meeting')
}
function start(own=false){
 return wrap((own?'<h1>How to start</h1>':'')+`<div class="startBar"><div>${face(people[0])}<div><b>hi@staff.host</b><small>Use your company email address.</small></div></div><button id="copy">Copy address</button><a href="mailto:hi@staff.host?subject=Help%20with%20my%20work&body=Hi%20Emma%2C%0A%0A" class="cta">Write to Staff ↗</a></div>`+d.start+link('limits','See all seven limits →','nextLink'),'start')
}
function pricing(){
 const row=j=>`<div class="rate"><h3>${E(j.title)}</h3><strong>${E(j.price)}</strong><p>${E(j.body)}</p></div>`
 return wrap(title('Start with a work email.','No card is needed to start. Your organization’s terms determine ongoing use.',people[2])+action('start','Email Emma')+head('How credits work.','Staff links to ERP•AI for metered usage. These are ERP•AI rates, not a monthly Staff subscription.')+series(d.pricing.slice(1,6),row)+'<details><summary>Detailed ERP•AI rates</summary>'+series(d.pricing.slice(6),row)+'</details><a class="nextLink" href="https://www.erp.ai/pricing" rel="noopener" target="_blank">Check current pricing ↗</a>','pricing')
}
function layout(s){
 let [kind,id]=s.split('/'), i=Number(id)||0
 if(s==='home')return (C?keyHero():D?teamHero():drawHero())+multi()+templates()+threads()+team()+meeting()+start()
 if(s==='work')return threads(0,true)+replies()+limits()
 if(kind==='thread')return threads(d.examples.findIndex(x=>x.slug===s),true)+replies()+limits()
 if(kind==='staff')return id?profile(people.find(x=>x.slug===s)):team(true)+asks()
 if(kind==='multiplayer'||kind==='dept')return multi(i,true)
 if(kind==='job')return job(i)
 if(kind==='reply'||kind==='inbox')return replies(i,true)+limits()
 if(kind==='limits')return limits(true)
 if(kind==='meetings')return meeting(true)
 if(kind==='catalog')return templates(true)
 if(kind==='pricing')return pricing()
 if(kind==='asks')return asks(true)
 if(kind==='start')return start(true)
 return d.pages[s]||d.pages[kind]
}
const send=(type,params={})=>{if(parent!==window)parent.postMessage({type,...params},'*')}
function display(s,notify=true){
 clearInterval(timer)
 try{s=decodeURIComponent(s)}catch{s='home'}
 if(!slugList.has(s))s='home'
 current=s
 mapObserver?.disconnect()
 let part=s.split('/')[0]
 document.body.className=style+' '+(s==='blog'?'journal':part==='blog'?'post':['privacy','terms','dpa'].includes(part)?'policy':'designed')+(s==='home'?' landing':'')
 document.title=routes.find(r=>r[0]===s)[1]+' · Staff Loop'
 root.innerHTML=`<a class="skip" href="#main">Skip to content</a>${header()}<main id="main" tabindex="-1">${layout(s)}</main>${footer()}`
 for(let el of $$('.avatar'))el.outerHTML=face(person(el.dataset.person))
 for(let el of $$('.thread-message'))el.open=true
 if($('.paper')&&typeof renderMathInElement==='function')renderMathInElement($('.paper'),{throwOnError:false})
 if($('#draft')){$('#draft').oninput=updateLinks;$('#draft').onsubmit=e=>e.preventDefault();updateLinks()}
 if($('#picker')){$('#picker').onchange=e=>choose(Number(e.target.value));choose(jobIndex)}
 if($('#copy'))$('#copy').onclick=async e=>{
   let b=e.target
   try{await navigator.clipboard.writeText('hi@staff.host');b.textContent='Copied'}catch{let r=document.createRange();r.selectNodeContents($('.startBar b'));let x=getSelection();x.removeAllRanges();x.addRange(r);b.textContent='Address selected'}
 }
 if($('.replay-call'))$('.replay-call').onclick=()=>{clearInterval(timer);let lines=$$('.said .line,.said-notes'),n=0;for(let el of lines)el.hidden=true;let tick=()=>{if(lines[n])lines[n++].hidden=false;if(n===lines.length)clearInterval(timer)};timer=setInterval(tick,1100);tick()}
 watchMap()
 if($('#nextStory'))$('#networkMap').onclick=e=>{if(e.target.closest('#nextStory')){scene=(scene+1)%stories.length;mapObserver?.disconnect();$('#networkMap').innerHTML=mapArt();watchMap();$('#nextStory').focus({preventScroll:true})}}
 if(s==='privacy/delete'||s==='dpa/sub-processors')document.getElementById(s.split('/')[1])?.scrollIntoView()
 else window.scrollTo(0,0)
 if(notify)send('navigated',{slug:s})
}
function choose(j){
 jobIndex=j;$('#picker').value=j;$('#keylabel').textContent=choiceLabels[j];$('.keyAction').href='#job/'+j
 $('#keyline').textContent='Email Emma from work. Her AI team sends '+(j===1?'the finished draft':'the result')+' back to your inbox.'
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-job]');if(b)choose(Number(b.dataset.job))
 const a=e.target.closest('a')
 if(!e.target.closest('.menu')&&$('.menu'))$('.menu').open=false
 if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 const href=a.getAttribute('href')||''
 if(!href.startsWith('#'))return
 e.preventDefault()
 let s=href.slice(1)
 if(s==='main')return $('#main').focus()
 if(!slugList.has(s))return
 if(window===parent&&location.hash!==href){location.hash=href}
 else display(s)
})
window.addEventListener('hashchange',()=>display(location.hash.slice(1)||'home'))
window.addEventListener('message',e=>{
 if(e.source!==parent||window===parent)return
 const msg=e.data||{}
 if(msg.type==='route'&&slugList.has(msg.slug)&&current!==msg.slug)display(msg.slug,false)
 if(msg.type==='scroll'&&Number.isFinite(msg.fraction)){skip=true;window.scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*msg.fraction);requestAnimationFrame(()=>requestAnimationFrame(()=>skip=false))}
})
window.addEventListener('scroll',()=>{if(skip||frame||parent===window)return;frame=requestAnimationFrame(()=>{frame=0;if(!skip)send('scroll',{fraction:Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))})})},{passive:true})
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('.menu').open=false;if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)||!e.target.closest('.tabs'))return;e.preventDefault();const a=[...e.target.closest('.tabs').children],idx=a.indexOf(e.target);let ix=e.key==='Home'?0:e.key==='End'?a.length-1:(idx+(e.key==='ArrowLeft'?-1:1)+a.length)%a.length;a[ix].click();requestAnimationFrame(()=>$('.tabs [aria-current]')?.focus())})
display(location.hash.slice(1)||'home',false);send('ready')
})()
