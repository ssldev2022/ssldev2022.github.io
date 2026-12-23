(()=>{
const current=portfolioPosts.find(p=>location.pathname.replace(/index\.html$/,'')==='/'+p.path);
if(!current?.series)return;
const items=portfolioPosts.filter(p=>p.published&&p.series?.id===current.series.id).sort((a,b)=>a.series.part-b.series.part);
if(items.length<2||!items.includes(current))return;
const index=items.indexOf(current),wide=matchMedia('(min-width:1150px)');
document.querySelectorAll('[data-language]').forEach(root=>{
const ko=root.lang==='ko',title=p=>ko?p.title:p.en.title,label=current.tag+(ko?' 시리즈':' series');
const box=document.createElement('details');
box.className='playlist';box.open=true;
box.innerHTML='<summary><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M0 2h15v2H0zM0 7h9v2H0zM0 12h7v2H0zM11 7l5 4-5 4z"/></svg>'+label+'<small>'+(index+1)+' / '+items.length+'</small></summary><nav aria-label="'+label+'"></nav>';
for(const p of items){
const here=p===current,row=document.createElement(here?'div':'a');
if(here)row.setAttribute('aria-current','page');else row.href='/'+p.path;
row.innerHTML='<b>'+(here?'▶':String(p.series.part).padStart(2,'0'))+'</b><img alt="" src="/note-'+p.art+'.svg?v=art4"><span>'+(here?'<em>'+(ko?'읽는 중':'Reading now')+'</em>':'')+title(p)+'</span>';
box.querySelector('nav').append(row)
}
root.classList.add('with-series');
root.querySelector('.article-series')?.remove();
root.querySelector('.article-nav').after(box);
const related=root.querySelector('.related');
if(related){
related.querySelector('h2').textContent=ko?'같은 시리즈':'In this series';
related.querySelectorAll('a').forEach(a=>a.remove());
for(const step of [-1,1]){
const p=items[index+step];if(!p)continue;
const a=document.createElement('a');a.href='/'+p.path;
a.innerHTML='<span>'+(step<0?(ko?'← 이전 글':'← Previous'):(ko?'다음 글 →':'Next →'))+'</span><span>'+title(p)+'</span>';related.append(a)
}}
let last=scrollY;
window.addEventListener('scroll',()=>{if(!root.hidden&&!wide.matches&&scrollY>260&&scrollY-last>40&&box.open&&!box.matches(':focus-within'))box.open=false;if(scrollY<last||scrollY-last>40)last=scrollY},{passive:true});
box.addEventListener('keydown',e=>{if(e.key==='Escape'){box.open=false;box.querySelector('summary').focus()}})
})
})();