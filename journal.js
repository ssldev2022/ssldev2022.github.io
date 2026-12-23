function draw(el){
let c=el.getContext('2d'),i=+el.dataset.i,s=453,rand=()=>((s=s*16807%2147483647)/2147483647);
c.scale(2,2);function rect(color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
function disc(color,x,y,r){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
rect(['#92a9b4','#e26438','#e3d9bd','#233c38'][i],0,0,688,400);
if(i===0||i===1){
for(let j=0;j<7;j++){let y=35+j*71,x=425-j*19;
for(let a of [-1,1]){c.save();c.translate(x,y);c.transform(a,.34,0,1,0,0);rect('#171e20',0,0,520,78);rect(a<0?'#ece4d1':'#79786f',0,0,520,22);for(let k=0;k<520;k+=28){rect(a<0?'#526368':'#30383a',k,25,25,41);rect(a<0?'#d8cbb6':'#65635a',k,22,4,49)}c.restore()}}
}else if(i===2){disc('#df5428',354,192,156);for(let j=0;j<85;j++){c.beginPath();for(let x=0;x<=690;x+=2)c.lineTo(x,145+j*4+53*Math.sin(x/100+j*.055)+25*Math.sin(x/55-j*.023));c.strokeStyle='#171e19';c.lineWidth=2.6;c.stroke()}}
else{for(let k=0;k<48;k++){c.save();c.translate(344,200);c.rotate(k*.026);c.strokeStyle='#e9e0b9';c.strokeRect(-145+k*1.8,-145+k*1.8,290-k*3.6,290-k*3.6);c.restore()}}
let img=c.getImageData(0,0,1376,800),d=img.data;for(let k=0;k<d.length;k+=4){let n=(rand()-.5)*31;for(let a=0;a<3;a++)d[k+a]+=n}c.putImageData(img,0,0)}
function cover(i){return '<canvas aria-hidden="true" width="1376" height="800" data-i="'+i+'"></canvas>'}

const params=new URLSearchParams(location.search),order=[0,2,1,3],posts=portfolioPosts;
let en=false,list=false;
function remember(key,value){try{localStorage.setItem(key,value)}catch{}}
try{en=localStorage.getItem('sean-portfolio-language')==='en';list=localStorage.getItem('notes-view')==='list'}catch{}
function render(){
const t=i=>en?posts[i].en:posts[i],cat=params.get('tab'),main=document.querySelector('main'),nav=document.querySelector('nav'),lang=document.querySelector('#lang');
document.documentElement.lang=en?'en':'ko';lang.textContent=en?'한국어':'EN';lang.onclick=()=>{en=!en;remember('sean-portfolio-language',en?'en':'ko');render()};
document.title=(id<0?'Notes':t(id).title)+' — Sean Lee';
function intro(i){return '<div class="intro"><div class="meta">'+posts[i].category+' / '+['Brixcon 02','Brixcon 01','AI','HCI'][i]+(id<0?'<span class="arrow">↗</span>':'')+'</div><h'+(id<0?2:1)+'>'+t(i).title+'</h'+(id<0?2:1)+'><p>'+t(i).excerpt+'</p></div>'}
if(id<0){
nav.innerHTML=['All','Projects','Reflections'].map(k=>'<a class="'+((cat||'all')===k.toLowerCase()?'on':'')+'" href="/?tab='+k.toLowerCase()+'">'+k+'</a>').join('')+['Card','List'].map((k,n)=>'<button aria-label="'+k+'" title="'+k+'" aria-pressed="'+(!!n===list)+'"><svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><path d="'+(n?'M1 2h16v2H1zM1 8h16v2H1zM1 14h16v2H1z':'M1 1h7v7H1zM10 1h7v7h-7zM1 10h7v7H1zM10 10h7v7h-7z')+'"/></svg></button>').join('');
nav.querySelectorAll('button').forEach((b,n)=>b.onclick=()=>{list=!!n;remember('notes-view',list?'list':'card');render();nav.querySelectorAll('button')[n].focus()});
main.innerHTML='<div class="grid '+(list?'list':'')+'">'+order.filter(i=>!['projects','reflections'].includes(cat)||posts[i].category.toLowerCase()===cat).map(i=>'<a class="card" href="/'+posts[i].path+'">'+intro(i)+(list?'':cover(i))+'</a>').join('')+'</div>'
}else{
nav.innerHTML='<a href="/">← '+(en?'All notes':'전체 글')+'</a><a href="/?tab='+posts[id].category.toLowerCase()+'">'+posts[id].category+'</a>';
let p=t(id),next=order[(order.indexOf(id)+1)%4];main.innerHTML='<article>'+intro(id)+cover(id)+'<section><p>'+p.body+'</p>'+p.sections.map(([q,ps])=>'<h3>'+q+'</h3>'+ps.map(s=>'<p>'+s+'</p>').join('')).join('')+'<a href="/'+posts[next].path+'"><small>'+(en?'Next':'다음 글')+' →</small><br>'+t(next).title+'</a></section></article>'}
main.querySelectorAll('canvas').forEach(draw)}
if(id<0&&params.get('tab')==='about')location.replace('/archive.html?tab=about');else render()
